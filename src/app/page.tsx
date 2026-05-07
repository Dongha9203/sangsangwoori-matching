import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 flex flex-col items-center gap-10">
      <h1 className="text-4xl font-bold text-center text-blue-700">
        상상우리 시니어 일자리 매칭
      </h1>
      <p className="text-2xl text-center text-gray-700">
        시니어 프로필을 등록하면 적합한 일자리를 자동으로 추천해드립니다.
      </p>
      <div className="grid grid-cols-1 gap-6 w-full max-w-2xl">
        <Link
          href="/register"
          className="flex items-center justify-center bg-blue-700 hover:bg-blue-800 text-white text-2xl font-semibold py-6 px-8 rounded-2xl shadow-md transition-colors"
        >
          프로필 등록하기
        </Link>
        <Link
          href="/recommendations"
          className="flex items-center justify-center bg-green-600 hover:bg-green-700 text-white text-2xl font-semibold py-6 px-8 rounded-2xl shadow-md transition-colors"
        >
          추천 일자리 보기
        </Link>
        <Link
          href="/admin"
          className="flex items-center justify-center bg-gray-700 hover:bg-gray-800 text-white text-2xl font-semibold py-6 px-8 rounded-2xl shadow-md transition-colors"
        >
          담당자 대시보드
        </Link>
      </div>
    </div>
  );
}
