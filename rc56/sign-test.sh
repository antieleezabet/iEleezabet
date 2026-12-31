set -eu
k=$(mktemp)
trap 'rm -f "$k"' EXIT
openssl genrsa -out "$k" 3072 2>/dev/null
mod=$(openssl rsa -in "$k" -noout -modulus|cut -d= -f2|perl -ne 'chomp;print pack "H*",$_'|base64 -w0)
echo "static class Pin {public const string Modulus=\"$mod\";}" > Pin.cs
cd lab
printf 'IEL-test-x64\n5.6.0.1\n643445856000000000' >TestFeed/manifest
for f in TestFeed/candidate.exe Microsoft.Web.WebView2.Core.dll Microsoft.Web.WebView2.WinForms.dll WebView2Loader.dll bottle.wav scold.wav spit.wav scene/model.js scene/scene.bundle.js scene/scene.html scene/windows.js scene/twitch.js;do
 printf '\n' >> TestFeed/manifest
 openssl dgst -sha256 -binary "$f"|base64 -w0 >> TestFeed/manifest
done
openssl dgst -sha256 -sign "$k" -out TestFeed/signature TestFeed/manifest
