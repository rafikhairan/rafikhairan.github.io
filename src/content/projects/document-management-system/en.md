---
title: Document Management System
summary: "KCIC's document management system for storing, searching, and controlling access to documents."
coverAlt: Document management system dashboard with a document summary and an activity chart
galleryAlt:
  - Archive folder contents grouped by department
  - Document search results with the keyword highlighted
  - Document detail page with its number, work unit, and summary
  - List of documents inside a folder
---

A document management system used by KCIC (Kereta Cepat Indonesia China), Indonesia's high-speed rail operator. It currently manages over 10,000 documents and is used by more than 100 people.

## What I did

I worked on the front end and back end in a team with an analyst, a project manager, and a DevOps engineer. Key features include:

- Search by document title and content
- Role-based access control
- Bulk document import
- Audit document management and user activity logs

## Challenge: searching inside large files

**Problem.** Users needed to find documents by what is in them, not just by title. But reading text from large files takes time and can overload the server.

**Solution.** I moved text extraction to a background queue with BullMQ. Apache Tika reads the text, then the result is processed in small batches and indexed in Elasticsearch. If a job fails, it is retried automatically.

**Result.** Users can carry on working right after uploading a file, and its content becomes searchable once processing is done.

All data shown in the images on this page is sample data.
