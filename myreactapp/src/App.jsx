// date and time
function App()
{
  const result={hindi: 80, maths:60, eng:50, phy:100, che:100}
  let totle=result.hindi+result.maths+result.eng+result.phy+result.che;
  let totle2=totle/5;
  const pass= totle2>35 ? "pass" : "fail" ;
  const hours=new Date().getHours();
  const mes= hours< 12 ? "Good Morning" : "Good Evening";
  const city=["Mandsaur", "Neemuch", "Ratlam", "Bhopal", "Indore"]
  const sum=[99,99]
  let summ=sum[0]+sum[1];

  return(
    <>
    <nav>
      <div className="left">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Service</a>
        <a href="#">Contect</a>
        <a href="#">About Us</a>
      </div>
    </nav>
    <div className="box1 abc">
      <h1>1. student  personal information</h1>
      <table border="1px" cellPadding="5px" cellSpacing="0px">
        <tr>
          <th>Name</th>
          <th>Class</th>
          <th>Roll Number</th>
          <th>College</th>
        </tr>
        <tr>
          <td >Lokesh chouhan</td>
          <td>BCA 3rd year</td>
          <td>23135036</td>
          <td>PG College</td>
        </tr>
        <tr>
          <td>Pratik</td>
          <td>BCA 3rd year</td>
          <td>231345621</td>
          <td>PG College</td>
        </tr>
      </table>
    </div>
    <div className="box2 abc">
    <h1>2. displays current date and time</h1>
    <h2>{new Date().toLocaleDateString()}</h2>
    <h2>{new Date().toLocaleTimeString()}</h2>
    </div>
    <div className="box3 abc">
    <h1>3. list of faveret movies</h1>
    <ul>
      <li>breaking bad</li>
      <li>Game of Throns</li>
      <li>true detective</li>
      <li>Fight Clube</li>
      <li>the matian</li>
      <li>Aventgers all movies </li>
    </ul>
    </div>
    <div className="box3 abc">
      <h1>Display simple product card</h1>
      <div className="image">
        <img src="https://images.pexels.com/photos/31299772/pexels-photo-31299772.jpeg?cs=srgb&dl=pexels-optical-chemist-340351297-31299772.jpg&fm=jpg" alt="" />
        <h4>Name : Suraj Mukhi</h4>
        <p>Price : ₹1400/-</p>
        <small>Description <br /> Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque officia maiores quam quo a, deleniti excepturi. Eveniet accusantium a molestias eius. Dolores sint vero id corporis harum veritatis et accusantium.</small>
      </div>
    </div>
    <div className="box4 abc">
      <h1>5. Show good morning and good night</h1>
      <h4>{mes}</h4>
    </div>
    <div className="box5 abc">
      <h1>6. user profile information in card formate</h1>
      <div className="info">
        <div className="profile"></div>
          <h2>Name : Lokesh Chouhan</h2>
          <p>Email : chouhanlokesh@gmail.com</p>
          <p>Phone : 7879092513</p>
          <p>City : Mandsaur</p>
      </div>
    </div>
    <div className="box3 abc">
      <h1>7. result</h1>
      <table border="1px" cellPadding="5px" cellSpacing="0px">
        <tr>
          <th>Subject</th>
          <th>Mask</th>
        </tr>
        <tr>
          <td>hindi</td>
          <td>{result.hindi}</td>
        </tr>
        <tr>
          <td>English</td>
          <td>{result.eng}</td>
        </tr>
        <tr>
          <td>Maths</td>
          <td>{result.maths}</td>
        </tr>
        <tr>
          <td>Physics</td>
          <td>{result.phy}</td>
        </tr>
        <tr>
          <td>Chemistry</td>
          <td>{result.che}</td>
        </tr>    
        <tr>
          <td>Totle</td>
          <td>{totle}</td>
          </tr>         
        <tr>
          <td>Pass or fail</td>
          <td>{pass}</td>
          </tr>         
      </table>
    </div>
    <div className="box4 abc">
      <div className="login">
        <form action="">
          <h2>Login Form</h2>
        <input type="text" placeholder="Enter Your Email" className="xyz" required />
        <input type="password" placeholder="Enter Your Password" className="xyz" required />
        <input type="submit" value="Sumbit" className="xyz bt"/>
        </form>
      </div>
    </div>
    <div className="box5 abc">
      <h1>Employee record table</h1>
      <table border="1px" cellPadding="5px" cellSpacing="0px"  bgcolor="lightgreen">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Department</th>
          <th>Salary</th>
        </tr>
        <tr>
          <td>1234456</td>
          <td>Lokesh chouhan</td>
          <td>It sector</td>
          <td>25000</td>
        </tr>
        <tr>
          <td>321456</td>
          <td>Pratik Ratnavat</td>
          <td>It sector</td>
          <td>25000</td>
        </tr>
        <tr>
          <td>9636363</td>
          <td>Vinit dhakad</td>
          <td>Maneger</td>
          <td>3000</td>
        </tr>
        <tr>
          <td>74108526</td>
          <td>shivam jain</td>
          <td>CA</td>
          <td>10000</td>
        </tr>
      </table>
    </div>
    <div className="box6 abc">
      <div id="main">
      <header>
        <nav>
          <a href="">Home</a>
          <a href="">About</a>
          <a href="">Contect Us</a>
          <a href="">Services</a>
          <a href="">Menu</a>
          <a href="">Block</a>
        </nav>
      </header>
      <section>
        <div className="box">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium exercitationem ea neque facilis. Culpa quia repellat, animi ratione magni, assumenda ullam provident ad aliquid unde eos neque odit. Exercitationem maiores incidunt ut, eaque reiciendis temporibus corporis unde aliquam molestiae! Recusandae natus vitae distinctio ut maiores, blanditiis odit provident deserunt quo nisi totam exercitationem velit, amet quae similique corrupti animi, excepturi vero incidunt. Quis quas, inventore iusto reiciendis nesciunt delectus neque iste unde voluptatem distinctio blanditiis aliquam esse quae dolor, perferendis nam iure voluptatibus! Incidunt nesciunt repudiandae accusamus quos architecto quaerat! Aut voluptatum excepturi facilis id sed dolor tenetur eius esse!</p>
        </div>
        <div className="box">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium exercitationem ea neque facilis. Culpa quia repellat, animi ratione magni, assumenda ullam provident ad aliquid unde eos neque odit. Exercitationem maiores incidunt ut, eaque reiciendis temporibus corporis unde aliquam molestiae! Recusandae natus vitae distinctio ut maiores, blanditiis odit provident deserunt quo nisi totam exercitationem velit, amet quae similique corrupti animi, excepturi vero incidunt. Quis quas, inventore iusto reiciendis nesciunt delectus neque iste unde voluptatem distinctio blanditiis aliquam esse quae dolor, perferendis nam iure voluptatibus! Incidunt nesciunt repudiandae accusamus quos architecto quaerat! Aut voluptatum excepturi facilis id sed dolor tenetur eius esse!</p>
        </div>
      </section>
      <footer>
        <p>@Copyright 2025 website.com</p>
      </footer>
      </div>
    </div>
    <div className="box8 abc">
      <h1>daynemic city data</h1>
      
      <h3>{city.length}</h3>
    </div>
    <div className="box8 abc">
      <h1>LIC</h1>
      <p>LiC Jivan Ke sath Bhi Jivan Ke bad bhi</p>
      <h2>1. Jivan Anand</h2>
      <p>2000/- per Month</p>
      <ul>
        <li></li>
      </ul>
    </div>
    <div className="box9 abc">
        <h2>{sum[0]+"+"+sum[1]}={summ}</h2>
    </div>
    <div className="box11 abc">
      <h1>. Adult or minor</h1>
      <input type="number" className="num" placeholder="Enter Your Age"  id="age"/>
     
      
    </div>
  </>);
}
export default App;