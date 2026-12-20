let obj = JSON.parse($response.body || '{}');

if (obj.Variables.hotword) {
  obj.Variables.hotword = [];
}

if (obj.Variables.adv) {
  obj.Variables.adv = {};
}

$done({
	body: JSON.stringify(obj)
});
