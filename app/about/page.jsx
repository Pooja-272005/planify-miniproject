// export default function AboutPage() {
//   return (
//     <section
//       style={{
//         padding: '60px 20px',
//         minHeight: 'calc(100vh - 90px)',
//         backgroundColor: '#000',
//         color: '#f8bbd0',
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'center',
//         alignItems: 'center',
//         textAlign: 'center',
//       }}
//     >
//       <h1
//         style={{
//           fontSize: '3rem',
//           fontWeight: '700',
//           marginBottom: '20px',
//           color: '#ff66b2',
//           letterSpacing: '1.2px',
//         }}
//       >
//         About Us
//       </h1>

//       <p
//         style={{
//           maxWidth: '700px',
//           fontSize: '1.2rem',
//           lineHeight: '1.6',
//           color: '#f0a7c1',
//         }}
//       >
//         Welcome to TaskMaster! We’re passionate about helping you organize your day and boost productivity.
//         Our mission is to provide a simple yet powerful ToDo app that keeps you motivated and on track.
//       </p>

//       <p
//         style={{
//           maxWidth: '700px',
//           fontSize: '1.1rem',
//           lineHeight: '1.6',
//           marginTop: '20px',
//           color: '#f0a7c1',
//         }}
//       >
//         Whether you’re managing work tasks, personal goals, or daily errands, TaskMaster is here to support your journey.  
//         Let’s take those small steps together to achieve big results!
//       </p>
//     </section>
//   );
// }





export default function AboutPage() {
  return (
    <section
      style={{
        padding: '60px 20px',
        minHeight: 'calc(100vh - 90px)',
        backgroundColor: '#000',
        color: '#f8bbd0',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '50px', // space between image and content
        flexWrap: 'wrap', // makes responsive on small screens
      }}
    >
      {/* Left Image */}
      <div style={{ flex: '1 1 300px', textAlign: 'center' }}>
        <img
          src="/product/girl-reading-intently-stockcake.jpg" // replace with your image
          alt="About Us"
          style={{
            width: '100%',
            maxWidth: '400px',
            height: 'auto',
            borderRadius: '12px',
          }}
        />
      </div>

      {/* Right Content */}
      <div style={{ flex: '1 1 300px', maxWidth: '600px' }}>
        <h1
          style={{
            fontSize: '3rem',
            fontWeight: '700',
            marginBottom: '20px',
            color: '#e57da0ff',
            letterSpacing: '1.2px',
          }}
        >

          About Us
        </h1>

        <p
          style={{
            fontSize: '1.2rem',
            lineHeight: '1.6',
            color: '#e5e2e3ff',
            marginBottom: '20px',
          }}
        >
      

Welcome to Planify,<br/> your go-to space for motivation, growth, and productivity. Our mission is simple: to inspire you to plan, act, and achieve your goals.

At Planify, we believe that small, consistent steps lead to big transformations. Whether you’re a student, professional, or dreamer, we provide practical tips, daily inspiration, and actionable challenges to help you stay focused and motivated every day.
<br/><br/>

<b style={{color:"#e57da0ff"}}>Why Planify?</b><br/><br/>
Because life is better when you have a plan — a roadmap to turn your dreams into reality. Our content is designed to encourage, energize, and guide you, making personal growth an achievable and exciting journey.

Join our community and start planning your success today. Let’s make motivation a habit, not just a feeling! </p>

        <p
          style={{
            fontSize: '1.1rem',
            lineHeight: '1.6',
            color: '#f9f8f9ff',
          }}
        >
          Whether you’re managing work tasks, personal goals, or daily errands, TaskMaster is here to support your journey.  
          Let’s take those small steps together to achieve big results!
        </p>
      </div>
    </section>
  );
}
