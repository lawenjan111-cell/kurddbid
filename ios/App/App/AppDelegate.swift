import UIKit
import Capacitor

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(handleSafeAreaRefresh),
            name: Notification.Name(rawValue: "CapacitorViewDidAppear"),
            object: nil
        )
        NotificationCenter.default.addObserver(
            self,
            selector: #selector(handleSafeAreaRefresh),
            name: UIDevice.orientationDidChangeNotification,
            object: nil
        )
        scheduleSafeAreaSyncBursts()
        return true
    }

    @objc private func handleSafeAreaRefresh() {
        scheduleSafeAreaSyncBursts()
    }

    private func scheduleSafeAreaSyncBursts() {
        syncWebViewSafeAreaInsets()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.15) { [weak self] in
            self?.syncWebViewSafeAreaInsets()
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.65) { [weak self] in
            self?.syncWebViewSafeAreaInsets()
        }
    }

    private func syncWebViewSafeAreaInsets() {
        DispatchQueue.main.async { [weak self] in
            let activeWin: UIWindow? = self?.window
                ?? UIApplication.shared.connectedScenes
                    .compactMap { $0 as? UIWindowScene }
                    .flatMap { $0.windows }
                    .first(where: { $0.isKeyWindow })
                ?? UIApplication.shared.windows.first

            guard let win = activeWin else { return }
            let insets = win.safeAreaInsets
            let maxSide = max(win.bounds.height, win.bounds.width)
            let isPortrait = win.bounds.height >= win.bounds.width
            let minTop: CGFloat = isPortrait ? (maxSide >= 850 ? 59.0 : (maxSide >= 812 ? 50.0 : 20.0)) : 0.0
            let topPx = max(insets.top, minTop)
            let bottomPx = max(insets.bottom, maxSide >= 812 ? 34.0 : 0.0)
            let leftPx = insets.left
            let rightPx = insets.right

            let js = """
            (function(){
              var r = document.documentElement;
              if (r) {
                r.style.setProperty('--kb-native-top', '\(topPx)px');
                r.style.setProperty('--kb-native-bottom', '\(bottomPx)px');
                r.style.setProperty('--kb-native-left', '\(leftPx)px');
                r.style.setProperty('--kb-native-right', '\(rightPx)px');
              }
            })();
            """
            if let capVC = win.rootViewController as? CAPBridgeViewController {
                capVC.webView?.evaluateJavaScript(js, completionHandler: nil)
            }
        }
    }

    func applicationWillResignActive(_ application: UIApplication) {
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        scheduleSafeAreaSyncBursts()
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        scheduleSafeAreaSyncBursts()
    }

    func applicationWillTerminate(_ application: UIApplication) {
    }

    func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        return ApplicationDelegateProxy.shared.application(app, open: url, options: options)
    }

    func application(_ application: UIApplication, continue userActivity: NSUserActivity, restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void) -> Bool {
        return ApplicationDelegateProxy.shared.application(application, continue: userActivity, restorationHandler: restorationHandler)
    }

}
