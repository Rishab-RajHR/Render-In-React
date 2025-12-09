The render() method is used in class components to define what UI should appear on the screen.

It must return JSX, which describes the structure of the component.

Render gets called automatically whenever the component’s state or props change.

It should remain a pure function, meaning it should not modify state or cause side effects.

Only one parent element can be returned from render.

Render improves UI consistency by re-evaluating output on updates.

Used mainly in older/class-based components, while functional components use return statements instead.
