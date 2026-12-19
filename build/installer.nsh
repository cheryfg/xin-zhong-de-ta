!macro customHeader
  ; 仅在覆盖安装器内置译文时允许重复定义语言字符串。
  !pragma warning push
  !pragma warning disable 6030
  LangString installing ${LANG_SIMPCHINESE} "正在安装，请稍候…"
  LangString appRunning ${LANG_SIMPCHINESE} "${PRODUCT_NAME} 正在运行。$\r$\n点击“确定”关闭应用。"
  LangString appClosing ${LANG_SIMPCHINESE} "正在关闭${PRODUCT_NAME}…"
  LangString decompressionFailed ${LANG_SIMPCHINESE} "解压文件失败，请重新运行安装程序。"
  LangString uninstallFailed ${LANG_SIMPCHINESE} "卸载旧版本失败，请重新运行安装程序。错误代码"
  !pragma warning pop
!macroend
