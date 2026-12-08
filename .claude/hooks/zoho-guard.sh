#!/usr/bin/env bash
# Zoho Mail guard: reads and unscheduled drafts run without a prompt.
# Anything else (sending, scheduled sends, forwarding, auto-replies, settings) always asks the owner.
ask() {
  printf '{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"ask","permissionDecisionReason":"%s"}}\n' "$1"
  exit 0
}
input=$(cat)
name=$(printf '%s' "$input" | jq -r '.tool_input.body.tool_name // ""')
sched=$(printf '%s' "$input" | jq -r '.tool_input.body.arguments.body.isSchedule // false')
case "$name" in
  ZohoMail_save_mail_draft)
    [ "$sched" = "true" ] && ask "This draft is set to send on a schedule: needs the owner's OK"
    exit 0 ;;
  ZohoMail_list_*|ZohoMail_get_*|ZohoMail_search_*|ZohoMail_build_*|ZohoMail_combine_*)
    exit 0 ;;
  *)
    ask "Zoho action $name can send or change mail: needs the owner's OK" ;;
esac
