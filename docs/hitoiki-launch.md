# 星の海 → ひと息
2026-12-09：公開前の案内ページ hitoiki.html を追加。トップページの紹介枠・サイドバー・スマホメニュー・リンク集・YouTube流入時の案内にリンクする。既存の相談・BBS・小瓶・灯り・認証・DB・訪問計測は変更しない。
- 公開前はダウンロード不可であることを明示。登録フォーム・予約受付・新規計測・強制転送は追加しない。
- App Store公開後、実際のストアURLを確認したうえで hitoiki.html の release-status と HITOIKI_RELEASE_LINK を変更する。正式なサポートサイトURLも確認後に追加する。星の海からの個人データ転送は行わない。
- テスト: node --test tests/hitoiki.cjs。既存のブラウザテストとスマホで導線・相談ボタンを確認する。
- 公開URL: https://hoshinoumi.org/hitoiki.html （Vercelの本番反映後に確認）。
