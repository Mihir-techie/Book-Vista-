const sendEmail = require('../services/emailService');

const checkoutCart = async (req, res) => {
  const { user, cartItems } = req.body;
  
  if (!user || !user.email) {
    return res.status(400).json({ message: 'User email is required for checkout notification' });
  }

  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  let bookListHtml = '<ul>';
  cartItems.forEach(item => {
    bookListHtml += `<li><strong>${item.title}</strong> by ${item.author} - $${item.price.toFixed(2)}</li>`;
  });
  bookListHtml += '</ul>';
  
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const message = `Hi ${user.name},\n\nYou have successfully selected the following books in your cart:\n\n${cartItems.map(b => '- ' + b.title).join('\n')}\n\nTotal Value: $${total.toFixed(2)}\n\nThank you for choosing BookVista!`;

  try {
    await sendEmail({
      email: user.email,
      subject: 'Your BookVista Cart Selection',
      message: message
    });
    
    res.json({ message: 'Cart notification sent successfully', cartItems });
  } catch (error) {
    res.status(500).json({ message: 'Error processing cart notification', error: error.message });
  }
};

module.exports = { checkoutCart };
