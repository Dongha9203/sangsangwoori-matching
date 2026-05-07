const COLUMNS = [
  { id: "unmatched", label: "미매칭", color: "border-red-400 bg-red-50", badge: "bg-red-100 text-red-700" },
  { id: "pending",   label: "매칭 대기", color: "border-yellow-400 bg-yellow-50", badge: "bg-yellow-100 text-yellow-700" },
  { id: "assigned",  label: "배정 완료", color: "border-green-400 bg-green-50", badge: "bg-green-100 text-green-700" },
];

export default function AdminPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-3">담당자 대시보드</h1>
      <p className="text-xl text-gray-600 mb-10">
        시니어 매칭 현황을 한눈에 확인하고 배정을 관리합니다.
      </p>

      <div className="grid grid-cols-3 gap-6">
        {COLUMNS.map((col) => (
          <div
            key={col.id}
            className={`rounded-2xl border-2 ${col.color} flex flex-col`}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-inherit">
              <span className="text-2xl font-bold text-gray-800">{col.label}</span>
              <span className={`text-lg font-semibold px-3 py-1 rounded-full ${col.badge}`}>
                0건
              </span>
            </div>
            <div className="flex-1 flex flex-col gap-3 p-5 min-h-64">
              <div className="rounded-xl bg-white border border-gray-200 p-4">
                <div className="h-5 w-32 rounded bg-gray-200 mb-2" />
                <div className="h-4 w-24 rounded bg-gray-100" />
              </div>
              <div className="rounded-xl bg-white border border-gray-200 p-4">
                <div className="h-5 w-28 rounded bg-gray-200 mb-2" />
                <div className="h-4 w-20 rounded bg-gray-100" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-lg text-gray-400 text-center">
        실제 데이터 연동 및 드래그 기능은 다음 블록에서 구현합니다.
      </p>
    </div>
  );
}
