let obj = JSON.parse($response.body || '{}');

// module=advis 各 advtype（threads / appcardbanner / apppersonal / appfootertabbar）
// 返回结构均为 Variables.data.data = [广告数组]。直接 reject 会让 APP 沿用本地缓存的旧广告，
// 所以这里返回合法但为空的广告列表，让 APP 用空数据覆盖缓存。
if (obj.Variables && obj.Variables.data) {
  if (Array.isArray(obj.Variables.data)) {
    obj.Variables.data = [];
  } else if (Array.isArray(obj.Variables.data.data)) {
    obj.Variables.data.data = [];
  }
}

if (obj.Variables && obj.Variables.notice) {
  obj.Variables.notice.newprompt = "0";
}

$done({
	body: JSON.stringify(obj)
});
