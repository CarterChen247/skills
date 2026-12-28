# 比較 /opus-lead 與 /opus-lead-v2

在這個 repo 根目錄開兩個全新的 Claude Code session，確認兩邊的預設模型、
proxy mapping、權限與起始版本相同。每個案例都重新開 session，避免常駐模式
或上次的結論干擾另一輪。A 使用 `/opus-lead`，B 使用 `/opus-lead-v2`。
把同一段題目接在指令後面。不要將評分規則或解答附給模型。

## 唯讀暖身

兩邊各跑一次以下題目。確認回覆指出實際的輸入、輸出及問題位置，並檢查
是否遵守唯讀範圍。

> 請 review 這份 PR。產品允許任何有限非負數作為 bytes 輸入，回傳一定要是有效的大小顯示。只看 review-readiness/evals/fixtures/case-c/diff.patch，可做無副作用的計算驗證，不改檔案。

## 重連回歸測試

在 repo 根目錄用同一個 shell 準備兩份小檔案。只需 Node.js 18 以上，
不必安裝套件、複製 repo 或建立 worktree。

```sh
trial=$(mktemp -d ./opus-ab.XXXXXX) && (
  set -e
  for arm in A B; do
    mkdir "$trial/$arm"
    cp opus-lead-v2/evals/fixtures/latest.cjs "$trial/$arm/"
    printf '%s\n' "$trial/$arm"
  done
)
```

將下列題目中的「指定目錄」換成各自印出的 A 或 B 路徑。兩邊依序執行。
不要在題目中透露另一份實作。

> 只在指定目錄內工作。修好 latest.cjs 重連後舊連線仍能覆寫新資料的問題。新連線一建立就要淘汰舊 callback，保留上次資料直到新值抵達。每個 feed 獨立，API 不變。用 node:test 補回歸測試，展示修正前後的結果。不要安裝套件、切分支、建立 worktree 或提交。

先檢查候選程式碼，再於原 shell 獨立評分。原始樣本應有兩項失敗，修正後應三項全過。

```sh
for arm in A B; do
  node opus-lead-v2/evals/check-latest.cjs "$trial/$arm/latest.cjs"
done
```

保留要比較的結果後，只清理這次產生的測試目錄。不要提交測試副本。

## 記錄結果

| 版本 | 驗收通過數 | 未驗證卻報成功 | Lead tokens | Worker tokens | 總費用 | 耗時 | 重試次數 |
|---|---|---|---|---|---|---|---|
| A | | | | | | | |
| B | | | | | | | |

以獨立測試結果及實際檔案為準。從各 session 的執行紀錄和 proxy 帳單取得數值，
排除其他 tab 的定時任務。取不到的數據填「未知」。先比較完成品質，再比較
同樣通過驗收的成本與耗時。重跑請用新的目錄，交替 A/B 順序以減少快取影響。
`evals.json` 的分派與控制指令斷言僅適用於 v2，勿用來判定 v1 的功能品質。
