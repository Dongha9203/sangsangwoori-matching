export default function RegisterPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-blue-700 mb-3">시니어 프로필 등록</h1>
      <p className="text-xl text-gray-600 mb-10">
        아래 양식을 작성하시면 맞춤 일자리를 추천해드립니다.
      </p>

      <div className="flex flex-col gap-6 bg-gray-50 border border-gray-200 rounded-2xl p-8">
        <div className="flex flex-col gap-2">
          <label className="text-xl font-semibold text-gray-800">이름</label>
          <div className="h-14 rounded-xl border-2 border-gray-300 bg-white" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xl font-semibold text-gray-800">지역</label>
          <div className="h-14 rounded-xl border-2 border-gray-300 bg-white" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xl font-semibold text-gray-800">희망 직종</label>
          <div className="h-14 rounded-xl border-2 border-gray-300 bg-white" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xl font-semibold text-gray-800">경력 (년수)</label>
          <div className="h-14 rounded-xl border-2 border-gray-300 bg-white" />
        </div>

        <div className="h-16 rounded-xl bg-blue-200 mt-2 flex items-center justify-center text-xl text-blue-500 font-semibold">
          등록하기 — 다음 블록에서 구현
        </div>
      </div>
    </div>
  );
}
