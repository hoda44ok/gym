
//     import React, { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { AuthContext } from "../../Context/AuthContext";
// import { useTranslation } from "react-i18next";

// export default function Offers() {
//   const { token } = useContext(AuthContext);
//   const { t } = useTranslation();

//   const [sessions, setSessions] = useState([]);
//   const [offers, setOffers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       setError("");
//       try {
//         // حصص التدريب
//         const sessionsRes = await axios.get(
//           "https://generous-optimism-production-4492.up.railway.app/api/subscriber/training-sessions",
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );
//         setSessions(sessionsRes.data?.data || []);

//         // العروض أو التنبيهات
//         const dashboardRes = await axios.get(
//           "https://generous-optimism-production-4492.up.railway.app/api/subscriber/dashboard",
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );
//         const recommendations = dashboardRes.data?.data?.data?.recommendations || [];
//         setOffers(recommendations.filter((r) => r.type === "renewal" || r.type === "sessions"));
//       } catch (err) {
//         setError(err.response?.data?.message || err.message || t("fetch_error"));
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [token, t]);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p>{t("loading")}...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 pt-8 pb-16">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* العنوان الرئيسي */}
//         <div className="mb-12 text-center md:text-left">
//           <h1 className="text-4xl md:text-4xl font-semibold text-gray-900 tracking-tight">
//             {t("My_sessions & offers")}
//           </h1>
//           <p className="text-lg text-gray-600 mt-3 font-medium">
//             {t("manage_your_sessions_and_offers")}
//           </p>
//         </div>

//         {/* قسم العروض */}
//         <section className="mb-16">
//           <div className="flex items-center justify-between mb-8">
//             <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
//               {t("current_offers")}
//             </h2>
//             <span className="bg-emerald-100 text-emerald-800 text-sm font-semibold px-4 py-2 rounded-full">
//               {offers.length} {t("active")}
//             </span>
//           </div>

//           {offers.length > 0 ? (
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {offers.map((offer, i) => (
//                 <div
//                   key={i}
//                   className={`relative rounded-2xl p-5 text-white overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ${
//                     offer.priority === "high"
//                       ? "bg-gradient-to-br from-rose-500 to-red-600"
//                       : offer.priority === "medium"
//                       ? "bg-gradient-to-br from-amber-500 to-orange-600"
//                       : "bg-gradient-to-br from-emerald-600 to-green-700"
//                   }`}
//                 >
//                   <div className="absolute inset-0 bg-black opacity-5"></div>
//                   <div className="relative z-10">
//                     <h3 className="text-xl md:text-2xl font-bold mb-3 leading-tight">
//                       {offer.title}
//                     </h3>
//                     <p className="text-white/90 text-base leading-relaxed">
//                       {offer.message}
//                     </p>
//                     {offer.priority === "high" && (
//                       <div className="mt-5 inline-block bg-white/25 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-bold">
//                         {t("limited_time")}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="bg-white/70 backdrop-blur-sm border-2 border-dashed border-gray-300 rounded-3xl p-20 text-center">
//               <div className="text-8xl mb-6 text-gray-300">Gift</div>
//               <p className="text-2xl font-semibold text-gray-600">{t("no_offers_currently")}</p>
//               <p className="text-gray-500 mt-3">{t("check_back_soon")}</p>
//             </div>
//           )}
//         </section>

//         {/* قسم الحصص */}
//         <section>
//           <div className="flex items-center justify-between mb-8">
//             <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
//               {t("My_sessions")}
//             </h2>
//             <span className="bg-gray-300 text-gray-700 text-sm font-semibold px-4 py-2 rounded-full">
//               {sessions.length} {t("booked")}
//             </span>
//           </div>

//           {sessions.length > 0 ? (
//             <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
//               {sessions.map((session) => (
//                 <div
//                   key={session.id}
//                   className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-200 overflow-hidden transition-all duration-300 group"
//                 >
//                   <div className="bg-gray-500 px-6 py-5 text-white">
//                     <div className="flex items-center justify-between">
//                       <h3 className="text-lg md:text-xl font-bold truncate pr-3">
//                         {session.name}
//                       </h3>
//                       <span className="text-3xl opacity-90">
//                         {["Ball", "Dumbbell", "PersonRunning", "Trophy"][Math.floor(Math.random() * 4)]}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="p-6 space-y-5">
//                     <div className="flex items-center gap-4 text-gray-700">
//                       <span className="text-xl">Calendar</span>
//                       <p className="font-medium">
//                         {new Date(session.date).toLocaleDateString("ar-EG", {
//                           weekday: "long",
//                           day: "numeric",
//                           month: "long",
//                         })}
//                       </p>
//                     </div>

//                     <div className="flex items-center gap-4 text-gray-700">
//                       <span className="text-xl">Clock</span>
//                       <p className="font-semibold text-lg">
//                         {new Date(session.date).toLocaleTimeString("ar-EG", {
//                           hour: "2-digit",
//                           minute: "2-digit",
//                         })}
//                       </p>
//                     </div>

//                     <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
//                       <span className="text-sm text-gray-600 font-medium">
//                         {t("remaining_sessions")}
//                       </span>
//                       <span className="text-3xl font-extrabold text-emerald-600">
//                         {session.remaining_sessions}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="px-6 pb-6">
//                     <button className="w-full bg-gray-400 text-white font-bold py-3.5 rounded-xl transition shadow-md hover:shadow-lg">
//                       {t("view_details")}
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="bg-white/70 backdrop-blur-sm border-2 border-dashed border-gray-300 rounded-3xl p-20 text-center">
//               <div className="text-8xl mb-6 text-gray-300">CalendarOff</div>
//               <p className="text-2xl font-semibold text-gray-600">{t("no_sessions_booked")}</p>
//               <p className="text-gray-500 mt-3 text-lg">{t("book_your_first_session")}</p>
//             </div>
//           )}
//         </section>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../Context/AuthContext";
import { useTranslation } from "react-i18next";

export default function Offers() {
  const { token } = useContext(AuthContext);
  const { t } = useTranslation();

  const [sessions, setSessions] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        // جلب الحصص
        const sessionsRes = await axios.get(
          "https:generous-optimism-production-4492.up.railway.app/api/subscriber/training-sessions",
          { headers: { Authorization: `Bearer ${token}` } }
        );
          console.log(sessionsRes);
        setSessions(sessionsRes.data?.data || []);

        // جلب العروض / التنبيهات
        const dashboardRes = await axios.get(
          "https:generous-optimism-production-4492.up.railway.app/api/subscriber/dashboard",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const recommendations = dashboardRes.data?.data?.data?.recommendations || [];
        setOffers(recommendations.filter((r) => r.type === "renewal" || r.type === "sessions"));
      } catch (err) {
        setError(err.response?.data?.message || err.message || t("fetch_error"));
      } finally {
        setLoading(false);
      }
      
    };
  

    fetchData();
  }, [token, t]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>{t("loading")}...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* عنوان الصفحة */}
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-semibold text-gray-900 tracking-tight">
            {t("My_sessions & offers")}
          </h1>
          <p className="text-lg text-gray-600 mt-3 font-medium">
            {t("manage_your_sessions_and_offers")}
          </p>
        </div>

        {/* قسم العروض */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
            {t("current_offers")}
          </h2>

          {/* {error && <p className="text-red-500 mb-4">{error}</p>} */}

          {offers.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.map((offer, i) => (
                <div key={i} className="p-4 rounded-xl bg-green-50 border border-green-200">
                  <h3 className="font-bold text-gray-900">{offer.title}</h3>
                  <p className="text-gray-700 mt-1">{offer.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-12">{t("no_offers_currently")}</p>
          )}
        </section>

        {/* قسم الحصص */}
        <section>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
            {t("My_sessions")}
          </h2>

          {sessions.length > 0 ? (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {sessions.map((session) => (
                <div key={session.id} className="bg-white rounded-xl shadow-md p-4 border border-gray-200">
                  <h3 className="font-bold text-gray-900">{session.name}</h3>
                  <p className="text-gray-700 mt-1">
                    {new Date(session.date).toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" })}
                  </p>
                  <p className="text-gray-700">
                    {new Date(session.date).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" })}
                  </p>
                  <p className="text-emerald-600 font-semibold mt-2">
                    {t("remaining_sessions")}: {session.remaining_sessions}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-12">{t("no_sessions_booked")}</p>
          )}
        </section>

      </div>
    </div>
  );
}
