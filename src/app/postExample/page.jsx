async function makePostRequest(params) {
	const res = await fetch(`${process.env.NEXT_URL}/api/hello`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ name: 'Yurij' }),
	});

	const data = await res.json();
	return data;
}

const PostExample = async () => {
	const { message } = await makePostRequest();
	return (
		<section className="content">
			<h2 className="section-title">Post request</h2>
<code>
<pre>
	{`const res = await fetch(\`\${process.env.NEXT_URL}/api/hello\`, {
method: 'POST',
headers: { 'Content-Type': 'application/json'},
body: JSON.stringify({ name: 'Yurij' }),
});`}
</pre>
</code>
			{message && <h3>{message}</h3>}
		</section>
	);
};

export default PostExample;
