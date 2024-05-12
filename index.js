const apiToken = '1234qwerty'

form.addEventListener('submit', (event) => {
  event.preventDefault()

  const data = new FormData(event.target)
  // add the API token
  data.set('apiToken', apiToken)

  fetch('/api/form', {
    method: 'POST',
    body: data,
  })
})
