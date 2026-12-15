import SwiftUI
import Capacitor

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            CapacitorView()
                .ignoresSafeArea()
                .onOpenURL { url in
                    // 위젯에서 hanla://open/voice-ko 같은 주소로 열리면 웹 앱이 읽을 모드를 저장
                    if url.scheme == "hanla" {
                        let mode = url.lastPathComponent
                        if ["text", "voice-ko", "voice-lo", "setup"].contains(mode) {
                            UserDefaults.standard.set(mode, forKey: "CapacitorStorage.pendingMode")
                        }
                    }
                    SceneDelegateProxy.shared.handle(openURL: url)
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}
