<%*
let title = tp.file.title
if (/^Untitled(?: \d+)?$/i.test(title)) {
  const answer = await tp.system.prompt("Write-up title", "")
  if (answer?.trim()) {
    title = answer.trim()
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
    if (slug && slug !== "index" && !(await tp.file.exists(tp.file.folder(true) + "/" + slug + ".md"))) {
      await tp.file.rename(slug)
    }
  }
}
-%>
---
title: <% JSON.stringify(title) %>
date: "<% tp.date.now('YYYY-MM-DD') %>"
description: ""
tags: []
publish: false
---

## Overview

<% tp.file.cursor(1) %>

## Observations

### Evidence

## Interpretation

## Lessons learned

## References
