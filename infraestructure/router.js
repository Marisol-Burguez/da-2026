    import { configureUserRouter } from "./user_router.js";

export function configureRouter(router) {
    console.log("Configuring main router...");
    configureUserRouter(router);
}   
