/**
 * Gmail filters through the Gmail advanced service (Gmail API v1).
 *
 *   listFilters()    - log every existing filter: criteria -> labels added / removed
 *   previewFilters() - dry run of createFilters(): logs what would be created, changes nothing
 *   createFilters()  - create the filters in Config.js, skipping any that already exist
 *
 * Filters only apply to new mail. Existing threads are left alone.
 */

function listFilters() {
  var names = labelNamesById_();
  var filters = Gmail.Users.Settings.Filters.list('me').filter || [];
  Logger.log('%s filter(s)', filters.length);
  filters.forEach(function (f) {
    var a = f.action || {};
    Logger.log('%s -> add [%s] remove [%s]%s',
      describeCriteria_(f.criteria),
      (a.addLabelIds || []).map(function (id) { return names[id] || id; }).join(', '),
      (a.removeLabelIds || []).map(function (id) { return names[id] || id; }).join(', '),
      a.forward ? ' forward ' + a.forward : '');
  });
}

function previewFilters() { applyRules_(true); }

function createFilters() { applyRules_(false); }

function applyRules_(dryRun) {
  var ids = labelIdsByName_();
  var existing = Gmail.Users.Settings.Filters.list('me').filter || [];
  var made = 0, skipped = 0;

  FILTER_RULES.forEach(function (rule) {
    var label = firstExisting_(rule.labels, ids);
    if (!label) {
      Logger.log('SKIP %s: none of these labels exist: %s', rule.name, rule.labels.join(', '));
      skipped++; return;
    }
    var add = [ids[key_(label)]];
    (rule.tags || []).forEach(function (t) {
      if (ids[key_(t)]) add.push(ids[key_(t)]);
      else Logger.log('NOTE %s: tag "%s" does not exist, left out', rule.name, t);
    });
    var remove = rule.archive ? ['INBOX'] : [];

    var same = existing.filter(function (f) { return sameCriteria_(f.criteria, rule.criteria); });
    if (same.length) {
      Logger.log('SKIP %s: a filter with the same criteria already exists (%s)', rule.name, describeCriteria_(rule.criteria));
      skipped++; return;
    }

    var resource = { criteria: rule.criteria, action: { addLabelIds: add } };
    if (remove.length) resource.action.removeLabelIds = remove;
    Logger.log('%s %s: %s -> %s%s%s%s', dryRun ? 'WOULD CREATE' : 'CREATE', rule.name,
      describeCriteria_(rule.criteria), label,
      add.length > 1 ? ' + tags' : '', rule.archive ? ', skip inbox' : '',
      rule.verify ? '  [verify sender]' : '');
    if (!dryRun) {
      existing.push(Gmail.Users.Settings.Filters.create(resource, 'me'));
    }
    made++;
  });
  Logger.log('%s: %s, skipped: %s', dryRun ? 'Would create' : 'Created', made, skipped);
}

// --- helpers ---------------------------------------------------------------

var CRITERIA_KEYS_ = ['from', 'to', 'subject', 'query', 'negatedQuery', 'hasAttachment', 'excludeChats', 'size', 'sizeComparison'];

function sameCriteria_(a, b) {
  a = a || {}; b = b || {};
  return CRITERIA_KEYS_.every(function (k) {
    return String(a[k] == null ? '' : a[k]).trim().toLowerCase() ===
           String(b[k] == null ? '' : b[k]).trim().toLowerCase();
  });
}

function describeCriteria_(c) {
  c = c || {};
  return CRITERIA_KEYS_.filter(function (k) { return c[k] != null && c[k] !== ''; })
    .map(function (k) { return k + ':' + c[k]; }).join(' ') || '(no criteria)';
}

function labels_() { return Gmail.Users.Labels.list('me').labels || []; }

function labelNamesById_() {
  var m = {};
  labels_().forEach(function (l) { m[l.id] = l.name; });
  return m;
}

// Same matching as the skill: case-insensitive, ignoring spaces, hyphens and underscores.
function key_(name) { return String(name).toLowerCase().replace(/[\s_-]+/g, ''); }

function labelIdsByName_() {
  var m = {};
  labels_().forEach(function (l) { m[key_(l.name)] = l.id; });
  return m;
}

function firstExisting_(names, ids) {
  for (var i = 0; i < names.length; i++) if (ids[key_(names[i])]) return names[i];
  return null;
}
