Unicode true
!include "MUI2.nsh"
!include "x64.nsh"
Name "iEleezabet RC5.6"
OutFile "iEleezabet-RC5.6-Setup-x64.exe"
InstallDir "$LOCALAPPDATA\Programs\iEleezabetRC5.6"
RequestExecutionLevel user
SetCompressor /SOLID zlib
!define MUI_FINISHPAGE_RUN "$INSTDIR\Launcher.exe"
!insertmacro MUI_PAGE_WELCOME
!define MUI_PAGE_CUSTOMFUNCTION_LEAVE VerifyDirectory
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_TEXT "Папка приложения:$\r$\n$INSTDIR$\r$\n$\r$\nЗапуск через Пуск → iEleezabet RC5.6. Для удаления откройте Установленные приложения."
!define MUI_FINISHPAGE_SHOWREADME "$INSTDIR"
!define MUI_FINISHPAGE_SHOWREADME_TEXT "Открыть папку приложения"
!define MUI_FINISHPAGE_SHOWREADME_FUNCTION OpenInstallFolder
!define MUI_FINISHPAGE_SHOWREADME_NOTCHECKED
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Russian"
Function OpenInstallFolder
 ExecShell "open" "$INSTDIR"
FunctionEnd
Function VerifyDirectory
 IfFileExists "$INSTDIR\*.*" 0 valid
 MessageBox MB_ICONSTOP "Выберите отдельную пустую папку приложения."
 Abort
 valid:
FunctionEnd
Function .onInit
 ${IfNot} ${RunningX64}
 MessageBox MB_ICONSTOP "Нужна 64-разрядная Windows."
 Abort
 ${EndIf}
FunctionEnd
Section
 SetOutPath "$INSTDIR"
 File /r "app\*"
 SetOutPath "$INSTDIR"
 SetShellVarContext current
 WriteUninstaller "$INSTDIR\Uninstall.exe"
 CreateShortcut "$SMPROGRAMS\iEleezabet RC5.6.lnk" "$INSTDIR\Launcher.exe"
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\iEleezabetRC5.6" "DisplayName" "iEleezabet RC5.6"
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\iEleezabetRC5.6" "UninstallString" '"$INSTDIR\Uninstall.exe"'
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\iEleezabetRC5.6" "InstallLocation" "$INSTDIR"
 CreateShortcut "$SMPROGRAMS\Удалить iEleezabet RC5.6.lnk" "$INSTDIR\Uninstall.exe"
SectionEnd
Section "Uninstall"
 Delete "$SMPROGRAMS\Удалить iEleezabet RC5.6.lnk"
 Delete "$SMPROGRAMS\iEleezabet RC5.6.lnk"
 DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\iEleezabetRC5.6"
 Delete "$INSTDIR\Launcher.exe"
 Delete "$INSTDIR\iEleezabet.exe"
 Delete "$INSTDIR\Microsoft.Web.WebView2.Core.dll"
 Delete "$INSTDIR\Microsoft.Web.WebView2.WinForms.dll"
 Delete "$INSTDIR\WebView2Loader.dll"
 Delete "$INSTDIR\LICENSE.txt"
 Delete "$INSTDIR\NOTICE.txt"
 Delete "$INSTDIR\README.txt"
 Delete "$INSTDIR\THREE-LICENSE"
 Delete "$INSTDIR\scold.wav"
 Delete "$INSTDIR\bottle.wav"
 Delete "$INSTDIR\spit.wav"
 Delete "$INSTDIR\scene\scene.html"
 Delete "$INSTDIR\scene\scene.bundle.js"
 Delete "$INSTDIR\scene\twitch.js"
 Delete "$INSTDIR\scene\windows.js"
 Delete "$INSTDIR\scene\model.js"
 RMDir "$INSTDIR\scene"
 Delete "$INSTDIR\Uninstall.exe"
 RMDir "$INSTDIR"
SectionEnd
