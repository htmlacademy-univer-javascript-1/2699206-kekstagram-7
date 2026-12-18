const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const ROUTE = {
  DATA: '/data',
  UPLOAD: '',
};

const METHOD = {
  GET: 'GET',
  POST: 'POST',
};

const makeRequest = async (method, route, body = null) => {
  const response = await fetch(`${BASE_URL}${route}`, { method, body });

  if (!response.ok) {
    throw new Error(
      `Ошибка запроса: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
};

const getData = () => makeRequest(METHOD.GET, ROUTE.DATA);

const sendData = (formData) => makeRequest(METHOD.POST, ROUTE.UPLOAD, formData);

export { getData, sendData };
