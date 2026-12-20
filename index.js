'use strict';

function slugify(input, { separator = '-', maxLength = 80 } = {}) {
  if (typeof input !== 'string') throw new TypeError('slugify expects a string');
  const slug = input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, separator)
    .replace(new RegExp(`^\\${separator}+|\\${separator}+$`, 'g'), '');
  return slug.slice(0, maxLength).replace(new RegExp(`\\${separator}+$`), '');
}

module.exports = { slugify };
