import WidgetKit
import SwiftUI

struct HanlaEntry: TimelineEntry { let date: Date }

struct HanlaProvider: TimelineProvider {
    func placeholder(in context: Context) -> HanlaEntry { HanlaEntry(date: Date()) }
    func getSnapshot(in context: Context, completion: @escaping (HanlaEntry) -> Void) { completion(HanlaEntry(date: Date())) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<HanlaEntry>) -> Void) {
        completion(Timeline(entries: [HanlaEntry(date: Date())], policy: .never))
    }
}

private let navy = Color(red: 15/255, green: 42/255, blue: 92/255)

struct LaunchButton: View {
    let title: String
    let mode: String
    let color: Color
    let fg: Color
    var body: some View {
        Link(destination: URL(string: "hanla://open/\(mode)")!) {
            Text(title)
                .font(.system(size: 14, weight: .semibold))
                .foregroundColor(fg)
                .frame(maxWidth: .infinity, minHeight: 40)
                .background(color)
                .clipShape(RoundedRectangle(cornerRadius: 12))
        }
    }
}

struct HanlaWidgetView: View {
    @Environment(\.widgetFamily) var family
    var body: some View {
        Group {
            if family == .systemSmall {
                VStack(alignment: .leading, spacing: 6) {
                    Text("한·라 번역").font(.system(size: 13, weight: .bold)).foregroundColor(.white)
                    Spacer()
                    Text("🎤 말하기").font(.system(size: 16, weight: .semibold)).foregroundColor(.white)
                    Text("탭해서 바로 시작").font(.system(size: 11)).foregroundColor(.white.opacity(0.8))
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
                .widgetURL(URL(string: "hanla://open/voice-ko"))
            } else {
                VStack(alignment: .leading, spacing: 8) {
                    Text("한·라 번역 · ແປ ເກົາຫຼີ-ລາວ").font(.system(size: 13, weight: .bold)).foregroundColor(.white)
                    Spacer(minLength: 0)
                    HStack(spacing: 6) {
                        LaunchButton(title: "🎤 한국어", mode: "voice-ko", color: Color(red: 47/255, green: 111/255, blue: 235/255), fg: .white)
                        LaunchButton(title: "🎤 ລາວ", mode: "voice-lo", color: Color(red: 200/255, green: 16/255, blue: 46/255), fg: .white)
                        LaunchButton(title: "글 번역", mode: "text", color: .white, fg: navy)
                    }
                }
            }
        }
        .modifier(HanlaBackground())
    }
}

struct HanlaBackground: ViewModifier {
    func body(content: Content) -> some View {
        if #available(iOSApplicationExtension 17.0, *) {
            content.containerBackground(navy, for: .widget)
        } else {
            content.padding().background(navy)
        }
    }
}

@main
struct HanlaWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "HanlaWidget", provider: HanlaProvider()) { _ in
            HanlaWidgetView()
        }
        .configurationDisplayName("한·라 번역")
        .description("한국어·라오스어 말하기와 글 번역을 바로 시작해요.")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}
