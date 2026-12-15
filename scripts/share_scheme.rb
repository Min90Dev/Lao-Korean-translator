# App 타깃용 공유 스킴을 만든다 (CI의 xcodebuild -scheme App 용).
require 'xcodeproj'
path = File.join(__dir__, '..', 'ios/App/App.xcodeproj')
proj = Xcodeproj::Project.open(path)
app = proj.targets.find { |t| t.name == 'App' }
scheme = Xcodeproj::XCScheme.new
scheme.configure_with_targets(app, nil)
scheme.save_as(path, 'App', true)
puts 'shared scheme App saved'
