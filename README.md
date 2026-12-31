# iEleezabet

[Официальный сайт](https://eleezabet.lol/) · [Все выпуски](https://github.com/antieleezabet/iEleezabet/releases)

## Скачать актуальную тестовую версию

| Платформа | Скачать | Установка |
| --- | --- | --- |
| macOS 12+ · RC5.9 | [EL12RC59.zip](https://github.com/antieleezabet/iEleezabet/releases/download/v5.9.0-rc/EL12RC59.zip) | Распакуйте в Загрузки, установите Command Line Tools и выполните `cd ~/Downloads/EL12RC59 && bash build.command`. |
| Windows 10/11 x64 · RC5.8 | [iEleezabet-RC5.8-Setup-x64.exe](https://github.com/antieleezabet/iEleezabet/releases/download/v5.8.0-rc/iEleezabet-RC5.8-Setup-x64.exe) | Тестовый установщик без цифровой подписи. Нужны WebView2 и .NET Framework 4.8. |

Обновления пока устанавливаются вручную. Архивы GitHub **Source code** — это исходники, а не установщики. Ниже приведена документация для предыдущего снимка исходников.

## Исходники RC5.7

Исходники без медиа, готовых программ, ключей и истории. Действия по клику — плевок, крик с жестом, бросок. Предусмотрены пять размеров. Для проверки LIVE задайте window.liveChannel в локальном twitch.js. В исходном дереве сетевой запрос статуса без этой настройки пропускается.

## Локальная сборка
Используйте только собственные или разрешённые ресурсы. В EL12RC57 нужны EL-Stride.glb с совместимыми костями и морфами, App.icns, Menu.png, spit.wav, scold.wav и bottle.wav. Формат PCM16 stereo 48 кГц. Параметры артикуляции привязаны к длительности реплик. Установите Node и выполните из корня:

```bash
npm install --no-save three@0.178.0 esbuild@0.28.2
node_modules/.bin/esbuild EL12RC57/mac.js --bundle --minify --outfile=EL12RC57/scene.bundle.js
bash EL12RC57/build.command --test
```

Mac с Command Line Tools — bash EL12RC57/build.command. Обновление вручную.
Для Windows 10/11 x64 требуются WebView2 Evergreen и .NET Framework 4.8. Положите в rc57/app собственную App.ico и Microsoft.Web.WebView2.Core.dll, Microsoft.Web.WebView2.WinForms.dll для Framework и x64 WebView2Loader.dll из одной версии Microsoft.Web.WebView2. См. LICENSE.txt, NOTICE.txt и THREE-LICENSE. Для сборки на Linux нужны Mono, NSIS 3, GNU coreutils и Bash. Экспортируйте NET48 (абсолютный путь к build/.NETFramework/v4.8 из Microsoft.NETFramework.ReferenceAssemblies.net48 1.0.3) и MCS (путь к mcs.exe).

```bash
cp EL12RC57/*.wav rc57/app/
cp EL12RC57/scene.bundle.js rc57/app/scene/
printf "window.model='%s';" "$(base64 -w0 EL12RC57/EL-Stride.glb)" >rc57/app/scene/model.js
source env54
cd rc57
source build.sh
makensis -V2 install.nsi
```

Лабораторная проверка из rc57 в том же shell: скопируйте в lab чистую распакованную предыдущую сборку с нужными локальными ресурсами и App.ico. Выполните bash test-feed.sh, затем compile -define:LAB -main:Checks -out:Checks.exe Launcher.cs Pin.cs Checks.cs и mono Checks.exe. Нужны OpenSSL и Perl. Тесты используют одноразовую подпись и имитируют отказ старта. Обновление с RC5.6 требует первоначальной ручной установки RC5.7.

## Канал выпуска
Канал выключен. CI только проверяет код. После согласования распространения доверенный владелец создаёт неэкспортируемый RSA-3072 ключ (exponent 65537) в управляемом хранилище с правом подписи только у утверждённого издателя. В Channel.cs при доверенной сборке подставляется только Base64 открытого модуля. Первоначальный Launcher распространяется отдельно с проверенной подписью. Для явного согласия создайте пустой updates.opt-in рядом с Launcher.exe. Удаление файла отключает канал и возвращает базу при следующем запуске. Проверка при запуске и каждые 6 часов. Установка только после выхода и повторного запуска. Слоты изолированы по пути и ключу. При ошибке готовности запускается проверенная предыдущая версия или база.

Из корня bash prepare-release.sh 5.7.0.1 создаёт отдельный неподписанный набор кода без иконки в EXE. Публикации нет. Проверить состав, лицензии и права. Если применяется Authenticode, подписать EXE до вычисления окончательных хешей и обновить строку 4. Через защищённое хранилище подписать точные байты manifest алгоритмом RSASSA-PKCS1-v1_5 SHA-256, сохранить 384 байта как signature. Срок приёма — 7 дней. Только после отдельного разрешения для тега v5.7.0.1 разрешён список файлов manifest, signature, iEleezabet.exe из staged, scene.bundle.js, scene.html, windows.js, twitch.js. Не брать EXE из приватной сборки. Не добавлять Launcher, установщик, модель, звук или иконки. Клиент сверяет область, версию, подпись и хеши. Медиаресурсы и WebView2 остаются из локальной поставки. Замена этих файлов требует ручной установки. Публичная публикация требует отдельного теста Windows и проверки доверенной подписи.
