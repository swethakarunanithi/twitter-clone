import { tweetsData } from "./data.js";

const tweetInput = document.getElementById("tweet-input");
const tweetBtn = document.getElementById("tweet-btn");
const feed = document.getElementById("feed");

document.addEventListener("click", function (e) {
  if (e.target.dataset.reply) {
    // console.log(e.target.dataset.reply);
    handleReplyClick(e.target.dataset.reply);
  } else if (e.target.dataset.like) {
    // console.log(e.target.dataset.like);
    handleLikeClick(e.target.dataset.like);
  } else if (e.target.dataset.retweet) {
    // console.log(e.target.dataset.retweet);
    handleRetweetClick(e.target.dataset.retweet);
  }
});

function handleReplyClick(replyId) {
  document.getElementById(`replies-${replyId}`).classList.toggle("hidden");
}

function handleRetweetClick(tweetId) {
  const targetTweetObj = tweetsData.filter(function (tweet) {
    return tweet.uuid === tweetId;
  })[0];

  if (targetTweetObj.isRetweeted) {
    targetTweetObj.isRetweeted = false;
    targetTweetObj.retweets--;
  } else {
    targetTweetObj.isRetweeted = true;
    targetTweetObj.retweets++;
  }
  render();

  console.log(targetTweetObj);
}

function handleLikeClick(tweetId) {
  console.log(typeof tweetId);
  console.log(tweetsData);
  const targetTweetObj = tweetsData.filter(function (tweet) {
    return tweet.uuid === tweetId;
  })[0];
  console.log(targetTweetObj);

  if (targetTweetObj.isLiked) {
    targetTweetObj.isLiked = false;
    targetTweetObj.likes--;
  } else {
    targetTweetObj.isLiked = true;
    targetTweetObj.likes++;
  }

  render();

  // console.log(targetTweetObj);
}

tweetBtn.addEventListener("click", handleTweetBtnClick);

function handleTweetBtnClick() {
  const newTweet = {
    handle: `@DonaldTrump😎`,
    profilePic: `https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNG9nLDvwpZpGhpKerQHCd-J7xCH8i4Z_t9Q&s`,
    likes: 1200,
    retweets: 200,
    tweetText: tweetInput.value,
    replies: [],
    isLiked: false,
    isRetweeted: false,
    uuid: "21212231321313",
  };
  // console.log(newTweet);
  tweetsData.unshift(newTweet);
  render();
}

function getFeedHtml() {
  let feedHtml = "";

  tweetsData.forEach(function (tweet) {
    let likeIconClass = "";
    let retweetIconClass = "";

    if (tweet.isLiked) {
      likeIconClass = "liked";
    } else {
      likeIconClass = "";
    }

    if (tweet.isRetweeted) {
      retweetIconClass = "retweeted";
    } else {
      retweetIconClass = "";
    }

    let repliesHtml = "";

    if (tweet.replies.length > 0) {
      tweet.replies.forEach(function (reply) {
        repliesHtml += ` <div class="tweet-reply">
        <div class="tweet-inner">
        <img src="${reply.profilePic}" class="profile-pic">
        <div>
        <p class="handle">${reply.handle}</p>
        <p >${reply.tweetText}</p>
        </div>
        </div>
        </div>`;
      });
    }

    feedHtml += `<div class="tweet">
    <div class="tweet-inner">
        <img src="${tweet.profilePic}" class="profile-pic">
        <div>
            <p class="handle">${tweet.handle}</p>
            <p class="tweet-text">${tweet.tweetText}</p>
            <div class="tweet-details">
                <span class="tweet-detail">
                <i class="fa-regular fa-comment-dots" data-reply="${tweet.uuid}"></i>
                    ${tweet.replies.length}
                </span>
                <span class="tweet-detail">
                <i class="fa-solid fa-heart ${likeIconClass} " data-like="${tweet.uuid}"></i>
                 ${tweet.likes}
                </span>
                <span class="tweet-detail">
                <i class="fa-solid fa-retweet ${retweetIconClass}" data-retweet="${tweet.uuid}"></i>
                  ${tweet.retweets}
                </span>
            </div>   
        </div>            
    </div>
</div>

<div class="hidden" id="replies-${tweet.uuid}">
${repliesHtml}
</div>


`;
  });

  return feedHtml;
}

function render() {
  feed.innerHTML = getFeedHtml();
}

render();
