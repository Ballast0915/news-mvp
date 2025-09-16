interface ArticleDetailProps {
  params: { id: string }
}

export default function ArticleDetailPage({ params }: ArticleDetailProps) {
  return (
    <div style={{ padding: '20px' }}>
      <h1>기사 상세 페이지</h1>
      <p>선택한 기사 ID: {params.id}</p>
    </div>
  )
}
