// D:\ArsaWebDeveloper\Project\Vexta\my-next-app\components\auth.ts
export const getToken = () => {
  if (typeof window === "undefined") return null;

  // 1) اول از localStorage
  const ls = localStorage.getItem("token");
  if (ls) return ls;

  // 2) اگر نبود، از کوکی token
  const m = document.cookie.match(/(?:^|;\s*)token=([^;]*)/);
  return m ? decodeURIComponent(m[1]) : null;
};
