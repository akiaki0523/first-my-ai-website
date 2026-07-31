// HTMLの読み込みが終わってから処理を開始
document.addEventListener("DOMContentLoaded", () => {
    const followButton = document.getElementById("followButton");
    const messageButton = document.getElementById("messageButton");
    const profileCard = document.querySelector(".profile-card");

    // 前回のフォロー状態をブラウザから読み込む
    let isFollowing =
        localStorage.getItem("isFollowing") === "true";

    // フォローボタンの表示を更新する関数
    function updateFollowButton() {
        if (isFollowing) {
            followButton.textContent = "フォロー中";
            followButton.classList.add("is-following");
            followButton.setAttribute("aria-pressed", "true");
        } else {
            followButton.textContent = "フォローする";
            followButton.classList.remove("is-following");
            followButton.setAttribute("aria-pressed", "false");
        }
    }

    updateFollowButton();

    // フォローボタンを押したとき
    followButton.addEventListener("click", () => {
        isFollowing = !isFollowing;

        // 状態をブラウザに保存
        localStorage.setItem("isFollowing", isFollowing);

        updateFollowButton();

        if (isFollowing) {
            showToast("フォローしました！");
        } else {
            showToast("フォローを解除しました");
        }
    });

    // メッセージボタンを押したとき
    messageButton.addEventListener("click", () => {
        showToast("メッセージ機能は準備中です");
    });

    // マウスの位置に合わせてカードを少し傾ける
    profileCard.addEventListener("mousemove", (event) => {
        const cardRect = profileCard.getBoundingClientRect();

        const mouseX = event.clientX - cardRect.left;
        const mouseY = event.clientY - cardRect.top;

        const rotateY =
            ((mouseX / cardRect.width) - 0.5) * 10;

        const rotateX =
            ((mouseY / cardRect.height) - 0.5) * -10;

        profileCard.style.transform =
            `perspective(800px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-5px)`;
    });

    // カードからマウスが離れたら元に戻す
    profileCard.addEventListener("mouseleave", () => {
        profileCard.style.transform = "";
    });
});

// 画面下に短い通知を表示する関数
function showToast(message) {
    const oldToast = document.querySelector(".toast");

    // すでに通知がある場合は削除
    if (oldToast) {
        oldToast.remove();
    }

    const toast = document.createElement("div");

    toast.className = "toast";
    toast.textContent = message;

    document.body.appendChild(toast);

    // 少し待ってから表示
    requestAnimationFrame(() => {
        toast.classList.add("show");
    });

    // 2秒後に消す
    setTimeout(() => {
        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 2000);
}
