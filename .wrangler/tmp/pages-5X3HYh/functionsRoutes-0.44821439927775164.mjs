import { onRequestPost as __api_contact_js_onRequestPost } from "/Users/om/Desktop/Projects/Amul-Shop/functions/api/contact.js"
import { onRequestPost as __api_enquiry_js_onRequestPost } from "/Users/om/Desktop/Projects/Amul-Shop/functions/api/enquiry.js"
import { onRequestGet as __api_health_js_onRequestGet } from "/Users/om/Desktop/Projects/Amul-Shop/functions/api/health.js"
import { onRequest as __api_contact_js_onRequest } from "/Users/om/Desktop/Projects/Amul-Shop/functions/api/contact.js"
import { onRequest as __api_enquiry_js_onRequest } from "/Users/om/Desktop/Projects/Amul-Shop/functions/api/enquiry.js"

export const routes = [
    {
      routePath: "/api/contact",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_contact_js_onRequestPost],
    },
  {
      routePath: "/api/enquiry",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_enquiry_js_onRequestPost],
    },
  {
      routePath: "/api/health",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_health_js_onRequestGet],
    },
  {
      routePath: "/api/contact",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_contact_js_onRequest],
    },
  {
      routePath: "/api/enquiry",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_enquiry_js_onRequest],
    },
  ]