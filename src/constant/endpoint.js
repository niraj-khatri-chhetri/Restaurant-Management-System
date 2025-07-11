const ENDPOINT = {
  //User Auth
  userLogin: "auth/user/login",
  userSignup: "auth/user/signUp",
  userLogout: "auth/user/logout",
  googleAuth: "auth/google/login",

  //user
  getUserProfile: "/user/profile",
  getUserBookingHistory: "/user/booking/history",
  updateUserProfile: "/user/update",

  // Event
  getEventList: "/event/list",
  getEventbyId: "/event/details",

  //Club
  getClubList: "/club/list",
  getClubDetail: "/club/detail",
  getEventsByClub: "/club/event/byclub",
  getClubEventDetail: "/club/event/detail",
  getClubRatingReview: "/club/ratingreview",
  addRatingReview: "/club/review",

  //booking
  createMovieBooking: "/booking/movieshow/create",
  createEventBooking: "/booking/event/create",
  createClubBooking: "/booking/club/create",
  cancelBooking: "/booking/cancel",

  //hall
  getCinemaHallList: "/cinemahall/list",
  getCinemaHallDetail: "/cinemahall/detail",
  getTicketCategory: "/ticket/section",

  //movie
  getMovieShowinCinema: "/movieshow/incinema",

  //blog
  getBlogList: "/blog/list",
  getBlogDetail: "/blog/detail",

  //landing page
  getHomeSection: "/home/section",

  //wallet
  ePayWalletInitiate: "/ePay/wallet/initiate",
  ePayWalletVerify: "/ePay/wallet/verify",

  // Transaction
  addTransaction: "/transaction/add",

  //ads banner
  getBanners: "/ad/banner/list",

  // onepg payment
  getPaymentInstruments: "/onepg/payment/instruments",
  getOnePGFormData: "/onepg/transaction/initiate",
  checkTransactionStatus: "/onepg/transaction/status",

  //Connect IPS
  connectIPS: "/connect-ips/transaction/initiate",
  validateconnectIps: "/connect-ips/transaction/validate"
};
export default ENDPOINT;
