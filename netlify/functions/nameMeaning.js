export default async (req) = {
  try {
     HTML dan kelgan ma'lumotni olish
    const body = req.body  JSON.parse(req.body)  {};
    const name = body.name;

    if (!name) {
      return new Response(
        JSON.stringify({ error Ism yuborilmadi }),
        { status 400 }
      );
    }

     OpenAI ga so‘rov
    const aiResponse = await fetch(httpsapi.openai.comv1chatcompletions, {
      method POST,
      headers {
        Content-Type applicationjson,
        Authorization `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body JSON.stringify({
        model gpt-4o-mini,
        messages [
          {
            role system,
            content Sen ism ma’nosini tushuntirib beradigan yordamchisan.
          },
          {
            role user,
            content `${name} ismining kelib chiqishi va ma’nosini qisqa, aniq va tushunarli qilib yoz.`
          }
        ]
      })
    });

    const data = await aiResponse.json();
    const result = data.choices.[0].message.content;

    if (!result) {
      return new Response(
        JSON.stringify({ error AI javob bermadi }),
        { status 500 }
      );
    }

     HTML ga natijani qaytarish
    return new Response(
      JSON.stringify({ result }),
      {
        status 200,
        headers {
          Content-Type applicationjson
        }
      }
    );

  } catch (err) {
    return new Response(
      JSON.stringify({ error Server xatosi }),
      { status 500 }
    );
  }
};
