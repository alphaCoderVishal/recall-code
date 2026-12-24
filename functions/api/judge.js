import { judge } from "../../judge/check.js";
export const onRequest = ({ request }) => judge(request);
