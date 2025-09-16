import Link from 'next/link'
import styles from './page.module.css'

export default function HomePage() {
  const articles = [
    { id: '1', title: '첫 번째 뉴스', summary: '첫 번째 뉴스 요약' },
    { id: '2', title: '두 번째 뉴스', summary: '두 번째 뉴스 요약' },
    { id: '3', title: '세 번째 뉴스', summary: '세 번째 뉴스 요약' },
  ]

  return (
    <div className={styles.container}>
      {articles.map((article) => (
        <Link key={article.id} href={`/article/${article.id}`}>
          <div className={styles.articleCard}>
            <h2>{article.title}</h2>
            <p>{article.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}