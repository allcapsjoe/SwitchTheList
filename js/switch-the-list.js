/**
 * @author joe apple
 */
 $(document).ready(function (){
			$("#doitagain").click(function() {
				$("#cblock").toggle();
				$("#thebox").addClass("flipInX").toggle().val('').one('webkitAnimationEnd oanimationend msAnimationEnd animationend',   
					function(e) {
						$('#thebox').removeClass('flipInX');
					});;
				$("#intro-text").text("Enter comma or newline delimited text below:");
				$("#results-inner").html("");
				$("#doit,#doitagain").toggle();	
			});

			$("span.adv-opt-title").click(function (){
				$("span.adv-opt-title i").toggleClass("fa-chevron-circle-right fa-chevron-circle-down");
				
				$("#adv-opt").slideToggle();	
			});
				
			$("#doit").click(function() { 
				$("#results-inner").html("");
				var strarray=$("#thebox").val();
				
				if(strarray.length == 0){
						$(".alert-warned").show().addClass("animated pulse ").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
      							$(this).removeClass("animated pulse ");
    						}).delay(2500).fadeOut("slow");					   	 	


				    return;}
				
				
				delNewLine = strarray.split('\n');
				delComma = strarray.split(',');
				randLetter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
				uniqid = randLetter + Date.now();
				selName = $("#sel-name").val();
				wFormTag = $("#form-tag").attr('checked');
				
				numNewLine = (strarray.split("\n").length - 1);
				numComma = (strarray.split(",").length - 1);
							
				if (numNewLine > numComma)
					{
						thedel = "\n"
						theNewdel = ","
						
					}
					else
					{
						thedel = ","
						theNewdel = "\n"
					}

							
				$.each(strarray.split(thedel), function(){
					$("#results-inner").append(this + theNewdel);	
				})
				s = $("#results-inner").text();
				$("#results-inner").text( s.replace(/,+$/, ""));

				$( "#thebox" ).addClass("animated flipInX").val( $( "#results-inner" ).text()).one('webkitAnimationEnd oanimationend msAnimationEnd animationend',   
					function(e) {
						$('#thebox').removeClass('flipInX');
					});
		
				$("#intro-text").text("Results:");
				$(".btn-copy").animate({opacity: "1"}, 500);
				
				
			});
			
			
			$('.btn-copy').zclip({
				path:'js/ZeroClipboard.swf',
				copy:function(){return $("#thebox").val();},
				afterCopy:function(){
						$(".alert-copied").show().addClass("animated fadeInLeft").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
      							$(this).removeClass("animated fadeInLeft");
    						}).delay(1500).fadeOut("slow");	
						
				}
			});
	
		 });