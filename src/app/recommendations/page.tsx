export default function RecommendationsPage() {
  const placeholderItems = [
    { rank: 1, score: 95 },
    { rank: 2, score: 88 },
    { rank: 3, score: 74 },
  ];

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-green-700 mb-3">추천 일자리 목록</h1>
      <p className="text-xl text-gray-600 mb-10">
        매칭 점수가 높은 순서로 추천 일자리를 보여드립니다.
      </p>

      <div className="flex flex-col gap-5">
        {placeholderItems.map((item) => (
          <div
            key={item.rank}
            className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-2xl px-8 py-6"
          >
            <div className="flex items-center gap-5">
              <span className="text-3xl font-bold text-gray-400">#{item.rank}</span>
              <div className="flex flex-col gap-1">
                <div className="h-6 w-48 rounded bg-gray-200" />
                <div className="h-5 w-32 rounded bg-gray-100" />
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-2xl font-bold text-green-600">{item.score}점</span>
              <div className="h-10 w-28 rounded-xl bg-green-100 flex items-center justify-center text-green-600 text-base font-medium">
                신청하기
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-lg text-gray-400 text-center">
        실제 데이터 조회 및 매칭 로직은 다음 블록에서 구현합니다.
      </p>
    </div>
  );
}
