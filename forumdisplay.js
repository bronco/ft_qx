let obj = JSON.parse($response.body || '{}');
let blockedAuthors = ["飞客卡讯", "官方"];

if (Array.isArray(obj.Variables.data.forum_threadlist)) {
  const newlist = obj.Variables.data.forum_threadlist.filter(post => {
      const author = post.author || "";

      // 规则 1：发帖人完全匹配或包含黑名单关键词（如“官方”可同时匹配“XX官方”）
      const isBlockedAuthor = blockedAuthors.some(keyword => author.includes(keyword));

      // 规则 2（可选）：如果需要同时屏蔽“职员”用户组，可取消下方注释
      const isStaff = post.authorprofile?.groupname === "职员";
      
      return !isBlockedAuthor && !isStaff;
      // return !isBlockedAuthor;
  });

  obj.Variables.data.forum_threadlist = newlist;
  obj.Variables.data.tpp = newlist.length;
}

if (obj.Variables.notice) {
  obj.Variables.notice.newprompt = "0";
}

$done({
	body: JSON.stringify(obj)
});
