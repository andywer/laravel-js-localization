var assert = require('assert');
var fs = require('fs');
var path = require('path');
var vm = require('vm');

['resources/js/localization.js', 'public/js/localization.min.js'].forEach(function (file) {
    var context = {};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../..', file), 'utf8'), context);
    var lang = context.Lang;
    lang.addMessages({en: {
        items: ':from - :to of :total',
        labels: ':to|:Total :TO :TOTAL :total'
    }});
    lang.setLocale('en');

    assert.strictEqual(lang.get('items', {from: 1, to: 10, total: 34}), '1 - 10 of 34');
    assert.strictEqual(lang.get('items', {total: 34, to: 10, from: 1}), '1 - 10 of 34');
    assert.strictEqual(lang.choice('labels', 2, {to: 'a', total: 'all'}), 'All A ALL all');
});
