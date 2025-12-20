<?php

include 'config.php';

session_start();

// Ensure the user is logged in before adding to cart
$user_id = $_SESSION['user_id'] ?? null;

if(!$user_id){
   header('location:login.php');
   exit();
}

// Handle the "add to cart" form submission from any page
if(isset($_POST['add_to_cart'])){

   $product_name     = $_POST['product_name']   ?? '';
   $product_price    = $_POST['product_price']  ?? 0;
   $product_image    = $_POST['product_image']  ?? '';
   $product_quantity = $_POST['product_quantity'] ?? 1;

   // Check if this product is already in the user's cart
   $check_cart_numbers = mysqli_query(
      $conn,
      "SELECT * FROM `cart` WHERE name = '$product_name' AND user_id = '$user_id'"
   ) or die('query failed');

   if(mysqli_num_rows($check_cart_numbers) > 0){
      $_SESSION['message'][] = 'already added to cart!';
   }else{
      mysqli_query(
         $conn,
         "INSERT INTO `cart`(user_id, name, price, quantity, image)
         VALUES('$user_id', '$product_name', '$product_price', '$product_quantity', '$product_image')"
      ) or die('query failed');
      $_SESSION['message'][] = 'product added to cart!';
   }
}

// After handling the request, send the user back to the previous page if possible,
// otherwise send them to the cart page.
if(!empty($_SERVER['HTTP_REFERER'])){
   header('Location: ' . $_SERVER['HTTP_REFERER']);
}else{
   header('Location: cart.php');
}
exit();

?>