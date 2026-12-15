# iOS 프로젝트에 WidgetKit 확장(HanlaWidget) 타깃을 추가한다. 이미 있으면 아무것도 안 한다.
require 'xcodeproj'
path = File.join(__dir__, '..', 'ios/App/App.xcodeproj')
proj = Xcodeproj::Project.open(path)
if proj.targets.any? { |t| t.name == 'HanlaWidget' }
  puts 'HanlaWidget target already present'
  exit 0
end
app = proj.targets.find { |t| t.name == 'App' } or abort 'App target not found'
ext = proj.new_target(:app_extension, 'HanlaWidget', :ios, '16.0', nil, :swift)
group = proj.main_group.find_subpath('HanlaWidget', true)
group.set_source_tree('<group>')
group.set_path('HanlaWidget')
swift = group.new_reference('HanlaWidget.swift')
group.new_reference('Info.plist')
ext.add_file_references([swift])
%w[WidgetKit SwiftUI].each do |fw|
  ref = proj.frameworks_group.new_file("System/Library/Frameworks/#{fw}.framework", :sdk_root)
  ext.frameworks_build_phase.add_file_reference(ref, true)
end
ext.build_configurations.each do |c|
  s = c.build_settings
  s['PRODUCT_BUNDLE_IDENTIFIER'] = 'app.hanla.translator.widget'
  s['INFOPLIST_FILE'] = 'HanlaWidget/Info.plist'
  s['PRODUCT_NAME'] = '$(TARGET_NAME)'
  s['SWIFT_VERSION'] = '5.0'
  s['IPHONEOS_DEPLOYMENT_TARGET'] = '16.0'
  s['TARGETED_DEVICE_FAMILY'] = '1,2'
  s['MARKETING_VERSION'] = '1.0'
  s['CURRENT_PROJECT_VERSION'] = '1'
  s['SKIP_INSTALL'] = 'YES'
  s['GENERATE_INFOPLIST_FILE'] = 'NO'
  s['LD_RUNPATH_SEARCH_PATHS'] = ['$(inherited)', '@executable_path/Frameworks', '@executable_path/../../Frameworks']
  s['CODE_SIGN_STYLE'] = 'Automatic'
end
app.add_dependency(ext)
embed = app.new_copy_files_build_phase('Embed Foundation Extensions')
embed.symbol_dst_subfolder_spec = :plug_ins
bf = embed.add_file_reference(ext.product_reference, true)
bf.settings = { 'ATTRIBUTES' => ['RemoveHeadersOnCopy'] }
proj.save
puts 'HanlaWidget target added'
