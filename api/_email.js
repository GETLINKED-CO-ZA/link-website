const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Same look as the website: dark green header with logo, sage background, marigold button.
function layout(title,bodyHtml){return `<!doctype html><html><body style="margin:0;background:#e9efe6;font-family:Arial,Helvetica,sans-serif;color:#10231a">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff">
<tr><td style="background:#10231a;padding:20px 28px"><img src="https://www.getlinked.co.za/images/logo-white.png" alt="LINK" height="44" style="display:block;height:44px;width:auto"></td></tr>
<tr><td style="padding:32px 28px"><h1 style="margin:0 0 16px;font-size:28px;line-height:1.1;color:#10231a">${esc(title)}</h1>${bodyHtml}
<p style="margin:28px 0 0"><a href="https://www.getlinked.co.za" style="background:#e8a317;color:#10231a;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:6px;display:inline-block">Visit getlinked.co.za</a></p></td></tr>
<tr><td style="background:#10231a;color:#ffffff;padding:16px 28px;font-size:12px">© LINK · getlinked.co.za</td></tr>
</table></td></tr></table></body></html>`}
module.exports={esc,layout};
