; Installing any release starts from the game inside it: forget a page downloaded by an earlier install.
; Saves are kept elsewhere (Local Storage) and are not touched.
!macro customInstall
  SetShellVarContext current
  RMDir /r "$APPDATA\Stick Story 2 Threads\game"
!macroend
