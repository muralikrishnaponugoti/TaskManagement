# TaskManagement

Technologies used 
backend:nodejs,expressjs
frontend:reactjs
database:mongodb

download the files with same structure
Before executin the code do the following 
  add .env file in the backend folder with contains dbUrl where the value is mongodb connection url and securityKey where the value any secretKey

Execution 
run npm install cammand with root folder 
run npm start cammand with root folder

i used the concurently package to  execute the backend and frontEnd codes simultaneously
some scripts are used in root folder package.json file to make simultaneous execution.

what existed where
as folder name tells all files related backend are existed in backend folder
and all files related to froentEnd are existed in FrontEnd folder

backend detail
{
  all routes related user will exist in userRoutes file which present under routes in backend 
  all responses for the request related user exist in userControler file which present under Controlers in backend
  the kind of  structured data that allowed to store user details in database is present in userSchema file under Schema in backend
  all  database related operation for user are existed in userDbHandle file under dbHandle folder in backend
  the jwt verification of the the request will handle in the jwtAuth file under middleware
  server file is the initial file for the backend
}

frontEnd Details
{
  all styles for the components is present under ComponentStyles folder
  all components prenst in the components folder
  here i used the contextApi for to handle the state variables that context file will exist under context folder
  all pages are present under pages folder 
}
  
  
