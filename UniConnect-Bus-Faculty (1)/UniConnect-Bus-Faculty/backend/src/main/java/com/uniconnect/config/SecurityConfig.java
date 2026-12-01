package com.uniconnect.config;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.List;
@Configuration public class SecurityConfig {
 @Bean SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
  return http.csrf(csrf->csrf.disable())
    .cors(cors->cors.configurationSource(corsSource()))
    .authorizeHttpRequests(auth->auth.requestMatchers(HttpMethod.GET,"/api/**").permitAll().anyRequest().hasRole("ADMIN"))
    .httpBasic(Customizer.withDefaults()).build();
 }
 @Bean UrlBasedCorsConfigurationSource corsSource(){
  CorsConfiguration c=new CorsConfiguration();c.setAllowedOrigins(List.of("http://localhost:5173","http://localhost:3000"));c.setAllowedMethods(List.of("GET","POST","PUT","DELETE","OPTIONS"));c.setAllowedHeaders(List.of("Authorization","Content-Type"));c.setAllowCredentials(true);
  UrlBasedCorsConfigurationSource source=new UrlBasedCorsConfigurationSource();source.registerCorsConfiguration("/**",c);return source;
 }
 @Bean UserDetailsService users(@Value("${app.admin.username}") String user,@Value("${app.admin.password}") String pass){
  return new InMemoryUserDetailsManager(User.withUsername(user).password(PasswordEncoderFactories.createDelegatingPasswordEncoder().encode(pass)).roles("ADMIN").build());
 }
}
