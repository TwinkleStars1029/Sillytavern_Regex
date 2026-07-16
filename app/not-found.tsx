import Link from "@/components/common/BaseLink";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404</p>
      <h1>這頁好像沒有匹配到。</h1>
      <p>連結可能已變更，請返回首頁或課程總覽。</p>
      <div>
        <Link className="button primary" href="/">
          返回首頁
        </Link>
        <Link className="button secondary" href="/learn">
          查看課程
        </Link>
      </div>
    </main>
  );
}
