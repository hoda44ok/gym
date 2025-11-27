// import { useState, useContext } from "react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import { AuthContext } from "../../Context/AuthContext";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [serverError, setServerError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const { saveToken } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const initialValues = { email: "", password: "" };
//   const validationSchema = Yup.object({
//     email: Yup.string().email("Invalid email").required("Email is required"),
//     password: Yup.string().min(6, "Min 6 chars").required("Password required"),
//   });

//   const handleSubmit = async (values) => {
//   try {
//     setLoading(true);
//     setServerError("");

//     const response = await axios.post(
//       "https://generous-optimism-production-4492.up.railway.app/api/auth/login",
//       values
//     );

// const resData = response.data?.data;

// const token = resData?.token;
// const role = resData?.user?.role || "user";



//     if (!token) {
//       setServerError("Token not received from server");
//       return;
//     }

//     saveToken(token, role);

//     const normalizedRole = role.toLowerCase();
//     if (normalizedRole === "admin" || normalizedRole === "super_admin") {
//       navigate("/admin/dashboard");
//     } else {
//       navigate("/user/home");
//     }

//   } catch (err) {
//     setServerError(err.response?.data?.message || err.message || "Login failed");
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
//         <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
//         {serverError && <p className="text-red-500 mb-4">{serverError}</p>}
//         <Formik
//           initialValues={initialValues}
//           validationSchema={validationSchema}
//           onSubmit={handleSubmit}
//         >
//           <Form className="space-y-4">
//             <div>
//               <label>Email</label>
//               <Field name="email" type="email" className="w-full border rounded px-3 py-2"/>
//               <ErrorMessage name="email" component="p" className="text-red-500"/>
//             </div>
//             <div>
//               <label>Password</label>
//               <Field name="password" type="password" className="w-full border rounded px-3 py-2"/>
//               <ErrorMessage name="password" component="p" className="text-red-500"/>
//             </div>
//             <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-2 rounded">
//               {loading ? "Logging in..." : "Login"}
//             </button>
//           </Form>
//         </Formik>
//       </div>
//     </div>
//   );
// }

import { useState, useContext } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { AuthContext } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";


export default function Login() { 
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const { saveToken } = useContext(AuthContext);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const initialValues = { email: "", password: "" };
  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required(t("email") + " is required"),
    password: Yup.string().min(6, "Min 6 chars").required(t("new_password") + " required"),
  });

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      setServerError("");

     
     const response = await axios.post(
       "https:generous-optimism-production-4492.up.railway.app/api/auth/login",
       values
     );
// console.log(response);
      const resData = response.data?.data;
      const token = resData?.token;
      const role = resData?.user?.role || "user";

      if (!token) {
        setServerError("Token not received from server");
        return;
      }

      saveToken(token, role);

      const normalizedRole = role.toLowerCase();
      if (normalizedRole === "admin" || normalizedRole === "super_admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/home");
      }
    } catch (err) {
      setServerError(err.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
<div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">

  {/* Animated Gradient Orbs Background */}
  <div className="absolute inset-0">
    <div className="absolute top-10 left-10 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
    <div className="absolute top-40 right-20 w-80 h-80 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>
    <div className="absolute -bottom-20 left-40 w-96 h-96 bg-lime-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
  </div>

  {/* Floating Sports Icons */}
  <div className="absolute inset-0 pointer-events-none">
    {[
      "⚽", "🏀", "🎾", "🏈", "🏐", "⚾"
    ].map((icon, i) => (
      <div
        key={i}
        className="absolute text-6xl opacity-10 animate-float-slow"
        style={{
          top: `${20 + i * 12}%`,
          left: i % 2 === 0 ? `${10 + i * 15}%` : 'auto',
          right: i % 2 === 1 ? `${10 + i * 10}%` : 'auto',
          animationDelay: `${i * 1.5}s`,
          animationDuration: `${12 + i}s`
        }}
      >
        {icon}
      </div>
    ))}
  </div>

  {/* Login Card */}
  <div className="relative z-10 w-full max-w-lg px-8">
    <div className="backdrop-blur-2xl bg-white/5 border border-green-500/30 rounded-3xl shadow-2xl overflow-hidden 
                    ring-1 ring-white/10 transform-gpu">
      
      {/* Header */}
      <div className="text-center pt-10 pb-8 px-6">
       <h1 className="text-3xl xs:text-4xl sm:text-5xl py-3 font-black bg-gradient-to-r  from-green-400 to-emerald-300 bg-clip-text text-transparent leading-snug break-words">
  {t("login")}
</h1>
        <p className="text-green-200/70 mt-3 text-sm tracking-wide">
          Welcome back, champion
        </p>
      </div>

      {/* Error Message */}
      {serverError && (
        <div className="mx-8 mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm text-center">
          {serverError}
        </div>
      )}

      {/* Form */}
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form className="px-8 pb-10 space-y-6">
            {/* Email Field */}
            <div className="relative group">
              <Field
                name="email"
                type="email"
                className="w-full px-5 py-4 bg-white/10 border border-green-500/40 rounded-2xl 
                         text-green-50 placeholder-green-400/60
                         focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent
                         transition-all duration-300 backdrop-blur-xl"
                placeholder={t("email")}
              />
              <ErrorMessage name="email" component="p" className="text-red-400 text-xs mt-2 ml-1" />
            </div>

            {/* Password Field */}
            <div className="relative group">
              <Field
                name="password"
                type="password"
                className="w-full px-5 py-4 bg-white/10 border border-green-500/40 rounded-2xl 
                         text-green-50 placeholder-green-400/60
                         focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent
                         transition-all duration-300 backdrop-blur-xl"
                placeholder={t("new_password")}
              />
              <ErrorMessage name="password" component="p" className="text-red-400 text-xs mt-2 ml-1" />

              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-green-300 hover:text-green-100 text-sm mt-3 block transition-colors underline-offset-4 hover:underline"
              >
                {t("forgot_password")}?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 mt-8 bg-gradient-to-r from-green-500 to-emerald-600 
                       hover:from-green-400 hover:to-emerald-500 
                       text-white font-bold text-lg rounded-2xl 
                       shadow-xl hover:shadow-green-500/25 
                       transform transition-all duration-300 
                       active:scale-98 disabled:opacity-70"
            >
              {isSubmitting ? "Signing in..." : t("login").toUpperCase()}
            </button>
          </Form>
        )}
      </Formik>
    </div>

    {/* Optional Footer */}
   
  </div>

  {/* Custom CSS Animations */}
  <style jsx>{`
    @keyframes blob {
      0%, 100% { transform: translate(0px, 0px) scale(1); }
      33% { transform: translate(30px, -50px) scale(1.1); }
      66% { transform: translate(-20px, 40px) scale(0.9); }
    }
    .animate-blob {
      animation: blob 20s infinite;
    }
    .animation-delay-2000 {
      animation-delay: 2s;
    }
    .animation-delay-4000 {
      animation-delay: 4s;
    }
    @keyframes float-slow {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-40px) rotate(10deg); }
    }
    .animate-float-slow {
      animation: float-slow 15s ease-in-out infinite;
    }
  `}</style>
</div>

    // <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 via-green-300 to-purple-400 overflow-hidden">
      
    //   {/* 🎨 Animated Sports Icons */}
    //   <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
    //     <div className="absolute animate-spin-slow left-10 top-20 text-white opacity-30 text-6xl">🏊‍♂️</div>
    //     <div className="absolute animate-bounce-slow left-1/2 top-10 text-white opacity-30 text-7xl">⚽</div>
    //     <div className="absolute animate-spin-slow-slow right-20 top-1/2 text-white opacity-30 text-8xl">🏀</div>
    //   </div>

    //   <div className="relative w-full max-w-md bg-white bg-opacity-90 p-8 rounded-2xl shadow-2xl backdrop-blur-md z-10">
    //     <h2 className="text-3xl font-bold text-center mb-6 text-green-700">{t("login")}</h2>

    //     {serverError && <p className="text-red-500 mb-4 text-center">{serverError}</p>}

    //     <Formik
    //       initialValues={initialValues}
    //       validationSchema={validationSchema}
    //       onSubmit={handleSubmit}
    //     >
    //       <Form className="space-y-5">
    //         <div>
    //           <label className="font-medium">{t("email")}</label>
    //           <Field
    //             name="email"
    //             type="email"
    //             className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-green-400 focus:outline-none"
    //           />
    //           <ErrorMessage name="email" component="p" className="text-red-500 mt-1" />
    //         </div>

    //         <div>
    //           <label className="font-medium">{t("new_password")}</label>
    //           <Field
    //             name="password"
    //             type="password"
    //             className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-green-400 focus:outline-none"
    //           />
    //           <ErrorMessage name="password" component="p" className="text-red-500 mt-1" />

    //           <button
    //             type="button"
    //             onClick={() => navigate("/forgot-password")}
    //             className="text-sm text-blue-600 hover:underline mt-2 block"
    //           >
    //             {t("forgot_password")}
    //           </button>
    //         </div>

    //         <button
    //           type="submit"
    //           disabled={loading}
    //           className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
    //         >
    //           {loading ? "Logging in..." : t("login")}
    //         </button>
    //       </Form>
    //     </Formik>
    //   </div>

    //   {/* CSS Animations */}
    //   <style>
    //     {`
    //       @keyframes spin-slow { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    //       @keyframes spin-slow-slow { 0% { transform: rotate(0deg); } 100% { transform: rotate(-360deg); } }
    //       @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-30px); } }

    //       .animate-spin-slow { animation: spin-slow 20s linear infinite; }
    //       .animate-spin-slow-slow { animation: spin-slow-slow 40s linear infinite; }
    //       .animate-bounce-slow { animation: bounce-slow 6s ease-in-out infinite; }
    //     `}
    //   </style>
    // </div>
    // <div className="min-h-screen flex items-center justify-center bg-gray-50">
    //   <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
    //     <h2 className="text-2xl font-bold text-center mb-6">{t("login")}</h2>

    //     {serverError && <p className="text-red-500 mb-4">{serverError}</p>}

    //     <Formik
    //       initialValues={initialValues}
    //       validationSchema={validationSchema}
    //       onSubmit={handleSubmit}
    //     >
    //       <Form className="space-y-4">

    //         <div>
    //           <label>{t("email")}</label>
    //           <Field name="email" type="email" className="w-full border rounded px-3 py-2" />
    //           <ErrorMessage name="email" component="p" className="text-red-500" />
    //         </div>

    //         <div>
    //           <label>{t("new_password")}</label>
    //           <Field name="password" type="password" className="w-full border rounded px-3 py-2" />
    //           <ErrorMessage name="password" component="p" className="text-red-500" />

    //           <button
    //             type="button"
    //             onClick={() => navigate("/forgot-password")}
    //             className="text-sm text-blue-600 hover:underline mt-1 block"
    //           >
    //             {t("forgot_password")}
    //           </button>
    //         </div>

    //         <button
    //           type="submit"
    //           disabled={loading}
    //           className="w-full bg-green-600 text-white py-2 rounded"
    //         >
    //           {loading ? "Logging in..." : t("login")}
    //         </button>

    //       </Form>
    //     </Formik>
    //   </div>
    // </div>
  );
}
