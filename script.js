/*
 * あとでCloudflare WorkersのURLに変更します。
 *
 * 例:
 * https://gemini-proxy.example.workers.dev
 */
const API_URL =
  "https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev";

document.addEventListener("DOMContentLoaded", () => {
  const followButton =
    document.getElementById("followButton");

  const messageButton =
    document.getElementById("messageButton");

  const aiInput =
    document.getElementById("aiInput");

  const askButton =
    document.getElementById("askButton");

  const aiStatus =
    document.getElementById("aiStatus");

  const aiAnswer =
    document.getElementById("aiAnswer");

  /*
   * フォローボタン
   */
  let isFollowing =
    localStorage.getItem("isFollowing") === "true";

  function updateFollowButton() {
    followButton.textContent =
      isFollowing ? "フォロー中" : "フォローする";

    followButton.classList.toggle(
      "is-following",
      isFollowing
    );

    followButton.setAttribute(
      "aria-pressed",
      String(isFollowing)
    );
  }

  updateFollowButton();

  followButton.addEventListener("click", () => {
    isFollowing = !isFollowing;

    localStorage.setItem(
      "isFollowing",
      String(isFollowing)
    );

    updateFollowButton();

    showToast(
      isFollowing
        ? "フォローしました"
        : "フォローを解除しました"
    );
  });

  /*
   * 「AIに質問」ボタンを押したら
   * 入力欄まで移動する
   */
  messageButton.addEventListener("click", () => {
    aiInput.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    aiInput.focus();
  });

  /*
   * Geminiへ質問する
   */
  askButton.addEventListener("click", askGemini);

  /*
   * Ctrl + Enterでも送信可能
   */
  aiInput.addEventListener("keydown", event => {
    if (
      event.key === "Enter" &&
      (event.ctrlKey || event.metaKey)
    ) {
      event.preventDefault();
      askGemini();
    }
  });

  async function askGemini() {
    const message = aiInput.value.trim();

    if (!message) {
      showToast("質問を入力してください");
      aiInput.focus();
      return;
    }

    if (API_URL.includes("YOUR-WORKER")) {
      aiAnswer.hidden = false;
      aiAnswer.textContent =
        "script.jsのAPI_URLをCloudflare WorkersのURLに変更してください。";
      return;
    }

    askButton.disabled = true;
    askButton.textContent = "考え中…";

    aiStatus.textContent = "Geminiが回答を作っています…";
    aiAnswer.hidden = true;
    aiAnswer.textContent = "";

    try {
      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          message
        })
      });

      const data = await response
        .json()
        .catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error ||
          `通信エラーが発生しました（${response.status}）`
        );
      }

      aiAnswer.textContent =
        data.answer || "回答を取得できませんでした。";

      aiAnswer.hidden = false;
      aiStatus.textContent = "";
    } catch (error) {
      console.error(error);

      aiAnswer.textContent =
        `エラー：${error.message}`;

      aiAnswer.hidden = false;
      aiStatus.textContent = "";
    } finally {
      askButton.disabled = false;
      askButton.textContent = "Geminiに聞く";
    }
  }
});

/*
 * 画面下に短い通知を表示する
 */
function showToast(message) {
  const oldToast =
    document.querySelector(".toast");

  if (oldToast) {
    oldToast.remove();
  }

  const toast = document.createElement("div");

  toast.className = "toast";
  toast.textContent = message;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2000);
}
