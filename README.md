## Submitting Forms via the Fetch API

The Fetch API is used to submit form data programmatically. This approach is useful for preventing a full page refresh or for adding supplemental data, such as an API token, that is not part of the form itself.

### Implementation

The default form submission behavior is first canceled by intercepting the `submit` event and calling `preventDefault()`.

A `FormData` object is then instantiated, using the form element as its source. This object automatically captures all current form values. Additional data can be appended directly to this `FormData` object.

Finally, the FormData object is sent as the `body` of a POST request using `fetch`. The browser automatically sets the correct `Content-Type` header to `multipart/form-data`.  