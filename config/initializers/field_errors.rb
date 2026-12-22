Rails.application.config.action_view.field_error_proc = proc do |html_tag, instance|
  next html_tag if html_tag.start_with?("<label")

  message = tag.p(instance.error_message.first.upcase_first)
  tag.div(safe_join([ html_tag, message ]), class: "field-with-errors")
end
