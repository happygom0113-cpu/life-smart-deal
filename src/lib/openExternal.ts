import { Device } from "@apps-in-toss/web-framework";

type TossWebViewWindow = Window & { ReactNativeWebView?: unknown };

/** 토스 앱(앱인토스 웹뷰) 안에서 실행 중인지 확인해요. */
export function isTossWebView(): boolean {
  return (
    typeof window !== "undefined" &&
    (window as TossWebViewWindow).ReactNativeWebView != null
  );
}

/**
 * 외부 파트너사 주소를 열어요.
 *
 * 1) 토스 앱 안에서는 앱인토스 SDK의 Device.openURL을 사용해요.
 * 2) 그 밖의 환경(로컬 브라우저 미리보기)에서는 window.open으로 넘어가요.
 * 3) 둘 다 안 되면 현재 창에서 이동을 시도해요.
 */
export async function openExternalUrl(url: string): Promise<boolean> {
  if (!url) return false;

  if (isTossWebView()) {
    try {
      await Device.openURL(url);
      return true;
    } catch {
      // SDK 호출이 실패하면 아래 브라우저 방식으로 넘어가요.
    }
  }

  if (typeof window === "undefined") return false;

  try {
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (opened) return true;
  } catch {
    // 팝업이 막히면 아래에서 현재 창 이동을 시도해요.
  }

  try {
    window.location.assign(url);
    return true;
  } catch {
    return false;
  }
}
