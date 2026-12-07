#!/usr/bin/env bash
# Sends an e-mail about dependency updates: send-mail.sh "<subject>" <file.html | file.md>
# HTML goes as it is; markdown is rendered by GitHub. Resend sends it.
# Needs GH_TOKEN for markdown, RESEND_API_KEY and MAIL_TO (the site owner's address); MAIL_FROM is optional, on a domain verified in Resend.
set -euo pipefail
subject=$1 file=$2
if [ -z "${RESEND_API_KEY:-}" ] || [ -z "${MAIL_TO:-}" ]; then echo "::warning::RESEND_API_KEY or MAIL_TO is missing, not sent: $subject"; exit 0; fi
if [[ $file == *.md ]]; then
	# Styles inline: Gmail drops <style>.
	cell='border:1px solid #d0d7de;padding:4px 12px;text-align:left'
	html=$(jq -n --rawfile text "$file" '{text: $text, mode: "gfm", context: env.GITHUB_REPOSITORY}' | gh api markdown --input - |
		sed -E -e 's|<table[^>]*>|<table style="border-collapse:collapse;margin:12px 0">|g' -e "s%<(th|td)( [^>]*)?>%<\1\2 style=\"$cell\">%g" \
			-e 's|<code[^>]*>|<code style="background:#f0f2f4;padding:1px 5px;border-radius:4px;font-size:13px">|g' -e 's|<pre[^>]*>|<pre style="background:#f6f8fa;padding:12px;border-radius:6px;overflow:auto;font-size:13px">|g')
	body="<div style=\"font:15px/1.5 Arial,Helvetica,sans-serif;color:#1f2328;max-width:760px\">$html</div>"
else
	body=$(cat "$file")
fi
jq -n --arg from "${MAIL_FROM:-podgruszecki.dev updates <updates@podgruszecki.dev>}" --arg to "$MAIL_TO" --arg subject "$subject" \
	--arg html "<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width\"></head><body>$body</body></html>" \
	'{from: $from, to: [$to], subject: $subject, html: $html}' |
	curl -sS --fail-with-body https://api.resend.com/emails -H "Authorization: Bearer $RESEND_API_KEY" -H 'Content-Type: application/json' --data-binary @-
echo
echo "Mail sent: $subject"
