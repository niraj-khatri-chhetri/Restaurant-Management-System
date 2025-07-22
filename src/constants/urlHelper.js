// urlHelper.js
export const getImgBaseURL = () => {
  let imgBaseURL;
  const currentUrl = window.location.href;
  const firstSlashIndex = currentUrl.indexOf("/", currentUrl.indexOf("//") + 2);
  const baseUrl =
    firstSlashIndex !== -1
      ? currentUrl.substring(0, firstSlashIndex)
      : currentUrl;

  switch (baseUrl) {
    case "http://localhost:3000":
    case "http://localhost:3001":
    case "http://localhost:3002":
      // console.log("Local Server");
      imgBaseURL = "http://localhost:8000/";
      break;
    case "https://bmw.threesixtyithub.com.np":
      console.log("Staging Server");
      imgBaseURL = "https://bmwback.threesixtyithub.com.np/";
      break;
    case "http://192.168.1.25:3000":
      console.log("Staging Server");
      imgBaseURL = "http://192.168.1.25:8000/";
      break;
    case "https://frontend.bookmeworld.com":
      console.log("Deployed Server");
      imgBaseURL = "https://backend.bookmeworld.com/";
      break;
    case "https://bookmeworld.com":
      console.log("Deployed Server");
      imgBaseURL = "https://backend.bookmeworld.com/";
      break;
    default:
      console.log("Unknown Server");
      imgBaseURL = "";
      break;
  }

  return imgBaseURL;
};
