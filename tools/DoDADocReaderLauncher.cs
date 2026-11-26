using System;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Net.NetworkInformation;
using System.Reflection;
using System.Threading;
using System.Windows.Forms;

[assembly: AssemblyTitle("DoDA Doc Reader Launcher")]
[assembly: AssemblyDescription("Starts the local read-only DoDA docs server if no listener exists on its port, then opens the Doc Reader in an Edge app window using the existing Default profile.")]
[assembly: AssemblyVersion("0.1.1.0")]
[assembly: AssemblyFileVersion("0.1.1.0")]

internal static class Program
{
    private const int Port = 8765;
    private const string PagePath = "/DoDA-docs/index.html";
    private static string lastDetail = "";

    private static bool PortListening()
    {
        foreach (IPEndPoint ep in IPGlobalProperties.GetIPGlobalProperties().GetActiveTcpListeners())
        {
            if (ep.Port == Port && (IPAddress.IsLoopback(ep.Address) || ep.Address.Equals(IPAddress.Any)))
                return true;
        }
        return false;
    }

    private static int Probe()
    {
        try
        {
            HttpWebRequest req = (HttpWebRequest)WebRequest.Create("http://127.0.0.1:" + Port + PagePath);
            req.Timeout = 4000;
            req.Method = "GET";
            req.Proxy = null;
            using (HttpWebResponse r = (HttpWebResponse)req.GetResponse())
            {
                lastDetail = "HTTP " + (int)r.StatusCode;
                return r.StatusCode == HttpStatusCode.OK ? 200 : -1;
            }
        }
        catch (WebException ex)
        {
            lastDetail = ex.Status.ToString();
            HttpWebResponse hr = ex.Response as HttpWebResponse;
            if (hr != null) lastDetail += " HTTP " + (int)hr.StatusCode;
            return -1;
        }
        catch (Exception ex)
        {
            lastDetail = ex.GetType().Name;
            return -1;
        }
    }

    [STAThread]
    private static int Main()
    {
        try
        {
            string baseDir = AppDomain.CurrentDomain.BaseDirectory;
            string script = Path.Combine(baseDir, "Start-DoDADocsServer.ps1");
            string[] edges = new string[] {
                @"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
                @"C:\Program Files\Microsoft\Edge\Application\msedge.exe" };
            string edge = null;
            foreach (string c in edges) { if (File.Exists(c)) { edge = c; break; } }
            if (edge == null)
                throw new FileNotFoundException("The Microsoft Edge executable was not found in the expected Program Files locations.");

            string userData = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                @"Microsoft\Edge\User Data");
            if (!Directory.Exists(Path.Combine(userData, "Default")))
                throw new DirectoryNotFoundException(
                    "The existing Edge Default profile was not found. No replacement profile will be created by this launcher.");

            if (!PortListening())
            {
                if (!File.Exists(script))
                    throw new FileNotFoundException(
                        "Keep this executable beside Start-DoDADocsServer.ps1 in the DoDA-docs tools folder.",
                        "Start-DoDADocsServer.ps1");
                ProcessStartInfo ps = new ProcessStartInfo();
                ps.FileName = Path.Combine(Environment.SystemDirectory, @"WindowsPowerShell\v1.0\powershell.exe");
                ps.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File \"" + script + "\" -Port " + Port;
                ps.UseShellExecute = false;
                ps.CreateNoWindow = true;
                ps.WorkingDirectory = baseDir;
                Process sp = Process.Start(ps);
                if (sp == null)
                    throw new InvalidOperationException("The docs server process did not start.");
                sp.Dispose();
                bool ok = false;
                DateTime deadline = DateTime.UtcNow.AddSeconds(25);
                while (DateTime.UtcNow < deadline)
                {
                    Thread.Sleep(400);
                    if (PortListening() && Probe() == 200) { ok = true; break; }
                }
                if (!ok)
                    throw new TimeoutException("The docs server did not serve the page within 25 seconds. Last check: " + lastDetail);
            }
            else if (Probe() != 200)
            {
                throw new InvalidOperationException(
                    "Port " + Port + " has a listener that is not serving the DoDA docs page (last check: " + lastDetail + "). " +
                    "The launcher did not start a server and did not stop anything.");
            }

            ProcessStartInfo start = new ProcessStartInfo();
            start.FileName = edge;
            start.Arguments =
                "--user-data-dir=\"" + userData + "\" " +
                "--profile-directory=\"Default\" " +
                "--app=\"http://127.0.0.1:" + Port + PagePath + "\" " +
                "--window-size=1280,900";
            start.UseShellExecute = false;
            start.WorkingDirectory = Path.GetDirectoryName(edge);
            Process launched = Process.Start(start);
            if (launched == null)
                throw new InvalidOperationException("Edge did not return a process handle.");
            launched.Dispose();
            return 0;
        }
        catch (Exception error)
        {
            MessageBox.Show(error.Message, "DoDA Doc Reader - launch failed",
                MessageBoxButtons.OK, MessageBoxIcon.Error);
            return 1;
        }
    }
}