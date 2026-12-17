import type { StudioGenerateRequest, StudioProvider, StudioProviderProfile } from '../shared.js';
import { type MaskPlane, type RgbaImage } from './mask-composite.js';
/** Prompt sent with the red-marked erase input. */
export declare const ERASE_PROMPT = "\u56FE\u4E2D\u6709\u4E00\u5757\u534A\u900F\u660E\u7EA2\u8272\u6807\u8BB0\u3002\u79FB\u9664\u7EA2\u8272\u6807\u8BB0\u8986\u76D6\u533A\u57DF\u5185\u7684\u7269\u4F53\uFF0C\u540C\u65F6\u53BB\u6389\u7EA2\u8272\u6807\u8BB0\u672C\u8EAB\uFF0C\u7528\u5468\u56F4\u7684\u80CC\u666F\u81EA\u7136\u8865\u5168\u8FD9\u5757\u533A\u57DF\u3002\u9664\u6B64\u4E4B\u5916\uFF0C\u753B\u9762\u91CC\u5176\u4ED6\u6240\u6709\u5185\u5BB9\u3001\u6784\u56FE\u548C\u5C3A\u5BF8\u90FD\u4FDD\u6301\u5B8C\u5168\u4E0D\u53D8\u3002";
/** Maximum accepted length of one local redraw instruction. */
export declare const REDRAW_MAX_CHARS = 500;
/** Whether an upstream error came from a channel safety or content-policy rejection. */
export declare function isSafetyRejection(message: string): boolean;
/** Build the prompt sent with one red-marked local redraw input. */
export declare function redrawPrompt(instruction: string): string;
/** Convert exported alpha coverage into a painted mask plane. */
export declare function maskFromAlpha(image: RgbaImage): MaskPlane;
/** Paint a translucent red overlay into painted pixels and copy everything else verbatim. */
export declare function markImage(original: RgbaImage, mask: MaskPlane): Uint8ClampedArray;
/** Pick a matching fixed aspect ratio; use the provider's automatic mode only when no fixed ratio matches. */
export declare function pickEditRatio(ratioOptions: readonly string[], width: number, height: number): string | undefined;
/** Validation result for one masked edit request. */
export type MaskEditRequestResult = {
    ok: true;
    request: StudioGenerateRequest;
} | {
    ok: false;
    reason: 'editing-unsupported' | 'ratio-unsupported';
};
/** Build the provider edit request for one red-marked masked edit input. */
export declare function buildMaskEditRequest(profile: StudioProviderProfile, form: {
    provider: StudioProvider;
    channel?: string | undefined;
    model: string;
    quality: string;
    resolution: string;
    generationQuality: string;
}, image: {
    width: number;
    height: number;
}, markedPngBase64: string, prompt: string): MaskEditRequestResult;
