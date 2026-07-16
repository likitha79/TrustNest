# Sample Documents

This folder holds placeholder document references for demonstration only.

In production, user documents (statements, policies, wills, ID proofs, nominee
forms) are uploaded to **Cloudinary**, and only their metadata and secure URLs
are stored in MongoDB via the `Document` model. No real documents are committed
to the repository.

The fictional document metadata used by the seeder lives in
[`../sample_data/documents.json`](../sample_data/documents.json) and points to
illustrative Cloudinary sample URLs.
